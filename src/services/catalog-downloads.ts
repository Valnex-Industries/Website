import "server-only";

import { CATALOG_PDF, CONTACT, SITE_NAME, siteUrl } from "@/lib/site";
import { sendMail } from "@/services/email";
import { getCatalogAttachments, type DeliveryResult, type SubmissionOutcome } from "@/services/inquiries";
import { insertAdmin, queryAdmin } from "@/services/supabase";

/**
 * Persisting and acknowledging Equipment Catalog PDF downloads in their own
 * `public.catalog_downloads` table. Skips saving duplicate rows when the same
 * normalized email and name combination already exists in Supabase, while still
 * allowing the visitor to download the PDF again seamlessly.
 */

export interface StoredCatalogDownload {
  name: string;
  email: string;
  catalogFilename: string;
  sourcePath: string | null;
  downloadedAt: string;
}

interface ExistingDownloadRow {
  id: string;
  name: string;
}

function toRow(record: StoredCatalogDownload) {
  return {
    downloaded_at: record.downloadedAt,
    name: record.name.trim(),
    email: record.email.trim().toLowerCase(),
    catalog_filename: record.catalogFilename,
    source_path: record.sourcePath,
  };
}

/**
 * Returns true if the database already has a row with the same email AND the
 * same name (trimmed, case-insensitive). If the email exists under a different
 * name, returns false so the new person's details are recorded.
 */
async function isDuplicateLead(email: string, name: string): Promise<boolean> {
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedName = name.trim().toLowerCase();

  const existing = await queryAdmin<ExistingDownloadRow>(
    `catalog_downloads?email=eq.${encodeURIComponent(normalizedEmail)}&select=id,name`,
  );

  if (!existing || existing.length === 0) return false;

  return existing.some(
    (row) => row.name.trim().toLowerCase() === normalizedName,
  );
}

async function save(
  record: StoredCatalogDownload,
): Promise<DeliveryResult & { duplicate: boolean }> {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY || !process.env.SUPABASE_URL) {
    console.info("[catalog-download] no Supabase configured; logging instead", toRow(record));
    return { ok: true, configured: false, delivered: false, duplicate: false };
  }

  const duplicate = await isDuplicateLead(record.email, record.name);
  if (duplicate) {
    console.info("[catalog-download] duplicate email + name skipped DB insert", {
      email: record.email.trim().toLowerCase(),
    });
    return { ok: true, configured: true, delivered: true, duplicate: true };
  }

  const result = await insertAdmin("catalog_downloads", toRow(record));
  return {
    ok: result.ok,
    configured: true,
    delivered: result.ok,
    error: result.error,
    duplicate: false,
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

async function notifyInternal(record: StoredCatalogDownload): Promise<DeliveryResult> {
  const to = process.env.INQUIRY_TO_EMAIL || "inquiry@valnexindustries.com";
  const safeName = escapeHtml(record.name);
  const safeEmail = escapeHtml(record.email);
  const safePath = escapeHtml(record.sourcePath || "/");

  return sendMail({
    to,
    fromName: `${SITE_NAME} Portal`,
    replyTo: record.email,
    subject: `Catalog Download | ${record.name}`,
    text: [
      "Catalog PDF Download",
      `Name:   ${record.name}`,
      `Email:  ${record.email}`,
      `File:   ${record.catalogFilename}`,
      `Source: ${record.sourcePath || "/"}`,
      `Time:   ${record.downloadedAt}`,
    ].join("\n"),
    html: `<div style="font-family:Arial,sans-serif;color:#02102e;line-height:1.5">
      <h2 style="margin:0 0 12px;color:#0047e1">Catalog PDF Download</h2>
      <p style="margin:4px 0"><strong>Name:</strong> ${safeName}</p>
      <p style="margin:4px 0"><strong>Email:</strong> ${safeEmail}</p>
      <p style="margin:4px 0"><strong>File:</strong> ${escapeHtml(record.catalogFilename)}</p>
      <p style="margin:4px 0"><strong>Source Page:</strong> ${safePath}</p>
      <p style="margin:4px 0"><strong>Time:</strong> ${escapeHtml(record.downloadedAt)}</p>
    </div>`,
  });
}

async function sendRequesterCopy(record: StoredCatalogDownload): Promise<DeliveryResult> {
  const catalogUrl = siteUrl(CATALOG_PDF.href);
  const attachments = getCatalogAttachments();
  const safeName = escapeHtml(record.name);

  return sendMail({
    to: record.email,
    fromName: SITE_NAME,
    replyTo: CONTACT.email,
    subject: `${SITE_NAME} · Product Catalog PDF`,
    text: [
      `Hi ${record.name},`,
      "",
      `Here is the ${SITE_NAME} product catalog PDF: ${catalogUrl}`,
      "",
      `If you need pricing or technical details, reply to this email or write to ${CONTACT.email}.`,
      "",
      SITE_NAME,
      CONTACT.address.full,
    ].join("\n"),
    html: `<div style="font-family:Arial,sans-serif;color:#02102e;line-height:1.6">
      <p>Hi ${safeName},</p>
      <p>Here is the ${escapeHtml(SITE_NAME)} catalog PDF. It is attached to this email, or you can download it directly here: <a href="${escapeHtml(catalogUrl)}" style="color:#0047e1">Download Catalog PDF</a>.</p>
      <p>Thank you,<br/>${escapeHtml(SITE_NAME)}<br/><a href="mailto:${escapeHtml(CONTACT.email)}" style="color:#0047e1">${escapeHtml(CONTACT.email)}</a></p>
    </div>`,
    attachments,
  });
}

export async function deliverCatalogDownload(
  record: StoredCatalogDownload,
): Promise<SubmissionOutcome> {
  const stored = await save(record);

  if (stored.duplicate) {
    return {
      configured: stored.configured,
      delivered: true,
    };
  }

  const [internalAlert, requesterEmail] = await Promise.all([
    notifyInternal(record),
    sendRequesterCopy(record).catch((err) => {
      console.error("[catalog-download] Requester email error:", err);
      return {
        ok: false,
        configured: true,
        delivered: false,
        error: err instanceof Error ? err.message : String(err),
      };
    }),
  ]);

  console.info("[catalog-download:delivery]", {
    email: record.email.trim().toLowerCase(),
    dbSaved: stored.delivered,
    internalEmailDelivered: internalAlert.delivered,
    requesterEmailDelivered: requesterEmail.delivered,
  });

  return {
    configured: stored.configured || internalAlert.configured,
    delivered: stored.delivered || internalAlert.delivered,
  };
}
