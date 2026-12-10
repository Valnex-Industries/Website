"use client";

import { useActionState, useEffect, useId, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Check, ChevronDown, Copy, Download, MessageCircle } from "lucide-react";
import { submitInquiry } from "@/app/inquiry/actions";
import {
  PRODUCT_OPTIONS,
  INITIAL_INQUIRY_STATE,
  MESSAGE_MAX,
  TIMELINES,
  VOLUMES,
  type InquiryErrors,
} from "@/lib/inquiry";
import { COUNTRIES, DEFAULT_COUNTRY_CODE } from "@/lib/countries";
import { CATALOG_PDF, CONTACT, SITE_NAME, whatsappDirectHref } from "@/lib/site";
import { useWhatsAppHref } from "@/lib/use-whatsapp-href";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { cn } from "@/utils/cn";

/** The form sits on a milk white card, so everything here is ink-on-white with
 *  blue accents. The 16px base size is deliberate: iOS Safari zooms the whole
 *  page when it focuses a field smaller than that. */
const FIELD_BASE =
  "w-full border bg-white px-4 py-3 text-base font-medium text-[color:var(--brand-ink)] outline-none transition-colors duration-300 placeholder:text-[color:var(--brand-ink)]/30 focus:bg-white focus:ring-1 focus:ring-[color:var(--brand-blue)] focus:border-[color:var(--brand-blue)] shadow-sm md:text-sm";

function fieldClass(hasError?: boolean) {
  return cn(
    FIELD_BASE,
    hasError
      ? "border-[#c81e1e]/60 focus:border-[#c81e1e] focus:ring-[#c81e1e]"
      : "border-[color:var(--brand-ink)]/15"
  );
}

function Label({ htmlFor, children, optional }: {
  htmlFor: string;
  children: string;
  optional?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="eyebrow flex items-center gap-2 text-[color:var(--brand-blue)]"
    >
      {children}
      {/* "optional" stays muted ink: if it were blue too the label would lose
          its hierarchy and both words would read with equal weight. */}
      {optional && (
        <span className="normal-case tracking-normal text-[color:var(--brand-ink)]/40">
          optional
        </span>
      )}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-xs font-medium text-[#c81e1e]">
      {message}
    </p>
  );
}

/** Native select, restyled to the blueprint palette. */
function Select({
  id,
  name,
  label,
  options,
  placeholder,
  defaultValue,
  errors,
}: {
  id: string;
  name: string;
  label: string;
  options: readonly { value: string; label: string }[];
  placeholder: string;
  defaultValue?: string;
  errors: InquiryErrors;
}) {
  const error = errors[name as keyof InquiryErrors];
  return (
    <div>
      <Label htmlFor={id} optional>
        {label}
      </Label>
      <div className="relative mt-3">
        <select
          id={id}
          name={name}
          defaultValue={defaultValue ?? ""}
          className={cn(fieldClass(Boolean(error)), "appearance-none pr-11")}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={14}
          strokeWidth={2.2}
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[color:var(--brand-blue)]"
        />
      </div>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

function CopyReferenceButton({ reference }: { reference: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(reference);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = reference;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.warn("[clipboard] Could not copy reference:", err);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-bold tracking-wide transition cursor-pointer active:scale-95",
        copied
          ? "border-emerald-600 bg-emerald-50 text-emerald-700"
          : "border-[color:var(--brand-blue)]/30 bg-[color:var(--brand-blue)]/5 text-[color:var(--brand-blue)] hover:bg-[color:var(--brand-blue)]/10"
      )}
      title="Click to copy Reference ID"
      aria-label="Copy reference ID to clipboard"
    >
      {copied ? (
        <>
          <Check size={14} className="stroke-[3]" />
          <span>Copied!</span>
        </>
      ) : (
        <>
          <Copy size={14} />
          <span>Copy ID</span>
        </>
      )}
    </button>
  );
}

export function InquiryForm() {
  const [state, formAction, pending] = useActionState(
    submitInquiry,
    INITIAL_INQUIRY_STATE,
  );
  const uid = useId();
  const [count, setCount] = useState(0);

  /* Arriving from a product page: /inquiry#product=chillers (or legacy ?product=).
     Held in state rather than as a defaultChecked radio, because a native radio
     group cannot be cleared once a choice is made and this one is optional. The
     component survives a failed submit, so the state preserves the pick. */
  const searchParams = useSearchParams();
  const requested = searchParams.get("product");
  const requestedRegion = searchParams.get("region");
  const [product, setProduct] = useState<string>(
    PRODUCT_OPTIONS.some((o) => o.value === requested) ? requested! : "",
  );
  const [region, setRegion] = useState<"india" | "uk" | "">(
    requestedRegion === "uk" || requestedRegion === "india"
      ? requestedRegion
      : (state.values?.region ?? ""),
  );
  const [phoneCountry, setPhoneCountry] = useState<string>(
    state.values?.phoneCountry ??
      (requestedRegion === "uk" ? "GB" : DEFAULT_COUNTRY_CODE),
  );

  useEffect(() => {
    const readHashParams = () => {
      const rawHash = window.location.hash.replace(/^#/, "");
      if (!rawHash) return;
      const hashParams = new URLSearchParams(rawHash);
      const hashProduct = hashParams.get("product");
      if (
        !requested &&
        hashProduct &&
        PRODUCT_OPTIONS.some((o) => o.value === hashProduct)
      ) {
        setProduct(hashProduct);
      }
      const hashRegion = hashParams.get("region");
      if (hashRegion === "uk" || hashRegion === "india") {
        setRegion(hashRegion);
        if (hashRegion === "uk") setPhoneCountry("GB");
      }
    };

    const frame = window.requestAnimationFrame(readHashParams);
    window.addEventListener("hashchange", readHashParams);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", readHashParams);
    };
  }, [requested]);

  const errors = state.errors;
  const values = state.values;
  const field = (name: string) => `${uid}-${name}`;
  const whatsappUrl = useWhatsAppHref(product || undefined);

  if (state.status === "success") {
    const customerEmail = state.values?.email;
    const customerName = state.values?.name;
    const ref = state.reference ?? "";
    const waText = `Hello ${SITE_NAME}, I submitted an inquiry (Reference: ${ref}). I would like to discuss specifications.`;
    const waUrl = whatsappDirectHref(waText);

    return (
      <div className="py-2 flex flex-col gap-6">
        <div className="flex items-center gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[color:var(--brand-blue)] shadow-md">
            <Check size={22} strokeWidth={3} className="text-white" />
          </span>
          <h2 className="text-[clamp(1.5rem,2.6vw,2.25rem)] font-black leading-tight tracking-tight text-[color:var(--brand-blue)]">
            Inquiry Registered.
          </h2>
        </div>

        <p className="text-sm font-medium leading-relaxed text-[color:var(--brand-ink)]/85 md:text-base">
          Thank you{customerName ? `, ${customerName}` : ""}. Your requirement has been registered and routed directly to our engineering desk.
          {customerEmail && (
            <span className="block mt-2 text-xs md:text-sm text-[color:var(--brand-ink)]/75">
              An automated confirmation &amp; our complete equipment catalog have also been emailed to <strong className="text-[color:var(--brand-ink)] font-semibold">{customerEmail}</strong>.
            </span>
          )}
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-[color:var(--brand-blue)]/25 bg-white p-4 shadow-sm">
          <div>
            <span className="eyebrow text-[color:var(--brand-blue)]/80 text-[10px]">
              Your Reference ID (Click to copy)
            </span>
            <div className="font-orbitron text-xl font-bold tracking-[0.14em] text-[color:var(--brand-ink)] mt-0.5 select-all">
              {ref}
            </div>
          </div>
          {ref && <CopyReferenceButton reference={ref} />}
        </div>

        <div className="border border-[color:var(--brand-ink)]/10 bg-[#f1f5f9] p-4 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="eyebrow text-[color:var(--brand-blue)] text-[10px]">
              Direct Contact &amp; Support
            </span>
            <span className="font-orbitron text-[9px] font-extrabold tracking-[0.2em] text-[#f97316] uppercase">
              Quality &bull; Excellence &bull; Commitment
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <a
              href={CATALOG_PDF.href}
              download={CATALOG_PDF.filename}
              data-catalog-direct="true"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-[color:var(--brand-blue)] bg-[color:var(--brand-blue)] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[color:var(--brand-blue-hover)] shadow-sm"
            >
              <Download size={14} />
              <span>Download Catalog (PDF)</span>
            </a>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-[#25D366] bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#20ba59] shadow-sm"
            >
              <MessageCircle size={14} />
              <span>Connect on WhatsApp</span>
            </a>
          </div>

          <div className="mt-1 pt-3 border-t border-[color:var(--brand-ink)]/10 text-xs text-[color:var(--brand-ink)]/75 space-y-1.5">
            <p>
              <strong>Email:</strong>{" "}
              <a href={`mailto:${CONTACT.email}`} className="text-[color:var(--brand-blue)] underline">
                {CONTACT.email}
              </a>
            </p>
            <p>
              <strong>Phone:</strong>{" "}
              <a href={`tel:${CONTACT.phones[0].replace(/\s+/g, "")}`} className="font-bold text-[color:var(--brand-blue)]">
                {CONTACT.phones[0]}
              </a>
            </p>
            <p>
              <strong>Service:</strong>{" "}
              <a href={`tel:${CONTACT.servicePhone.replace(/\s+/g, "")}`} className="font-bold text-[color:var(--brand-blue)]">
                {CONTACT.servicePhone}
              </a>
            </p>
            <p>
              <strong>Location:</strong>{" "}
              <a
                href={CONTACT.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[color:var(--brand-blue)] underline inline-flex items-center gap-1"
              >
                <span>
                  {CONTACT.address.street}, {CONTACT.address.locality} (Open in Maps &rarr;)
                </span>
              </a>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="self-start text-xs font-semibold text-[color:var(--brand-ink)]/60 hover:text-[color:var(--brand-blue)] transition underline cursor-pointer"
        >
          Submit another inquiry &rarr;
        </button>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="flex flex-col gap-8">
      {state.status === "error" && state.message && (
        <p
          role="alert"
          className="border border-[#c81e1e]/40 bg-[#c81e1e]/[0.06] px-5 py-4 text-sm font-medium text-[color:var(--brand-ink)]"
        >
          {state.message}
        </p>
      )}

      {/* Honeypot: hidden from people, irresistible to bots. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="pointer-events-none absolute h-0 w-0 opacity-0"
      />
      <input type="hidden" name="region" value={region} />

      {region === "uk" && (
        <div className="flex flex-wrap items-center justify-between gap-2 border border-[#f97316]/35 bg-[#f97316]/[0.08] px-4 py-3 text-xs font-semibold text-[color:var(--brand-ink)]">
          <span>
            UK Group Inquiry · Tagged for VALNEX LTD, United Kingdom
          </span>
          <button
            type="button"
            onClick={() => {
              setRegion("");
              setPhoneCountry(DEFAULT_COUNTRY_CODE);
            }}
            className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#f97316] hover:underline"
          >
            Clear UK tag
          </button>
        </div>
      )}

      <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
        <div>
          <Label htmlFor={field("name")}>Full name</Label>
          <input
            id={field("name")}
            name="name"
            type="text"
            autoComplete="name"
            defaultValue={values?.name}
            placeholder="Dana Okonkwo"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${field("name")}-error` : undefined}
            className={cn(fieldClass(Boolean(errors.name)), "mt-3")}
          />
          <FieldError id={`${field("name")}-error`} message={errors.name} />
        </div>

        <div>
          <Label htmlFor={field("email")}>Work email</Label>
          <input
            id={field("email")}
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={values?.email}
            placeholder="dana@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${field("email")}-error` : undefined}
            className={cn(fieldClass(Boolean(errors.email)), "mt-3")}
          />
          <FieldError id={`${field("email")}-error`} message={errors.email} />
        </div>

        <div>
          <Label htmlFor={field("company")}>Company</Label>
          <input
            id={field("company")}
            name="company"
            type="text"
            autoComplete="organization"
            defaultValue={values?.company}
            placeholder="Meridian Manufacturing"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? `${field("company")}-error` : undefined}
            className={cn(fieldClass(Boolean(errors.company)), "mt-3")}
          />
          <FieldError id={`${field("company")}-error`} message={errors.company} />
        </div>

        <div>
          <Label htmlFor={field("phone")} optional>
            Phone
          </Label>
          {/* Country is picked, not typed. The server folds the two into one
              E.164 string, so the database never sees a free-text number. */}
          <div className="mt-3 flex gap-2">
            <div className="relative shrink-0">
              <select
                name="phoneCountry"
                aria-label="Country dialling code"
                value={phoneCountry}
                onChange={(e) => setPhoneCountry(e.target.value)}
                className={cn(
                  fieldClass(),
                  "w-[7.5rem] appearance-none pr-9 sm:w-[9rem]",
                )}
              >
                {COUNTRIES.map((country) => (
                  <option key={country.code} value={country.code}>
                    {country.name} ({country.dial})
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                strokeWidth={2.2}
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[color:var(--brand-blue)]"
              />
            </div>
            <input
              id={field("phone")}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              defaultValue={values?.phone}
              placeholder="94294 81086"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `${field("phone")}-error` : undefined}
              className={cn(fieldClass(Boolean(errors.phone)), "min-w-0 flex-1")}
            />
          </div>
          <FieldError id={`${field("phone")}-error`} message={errors.phone} />
        </div>
      </div>

      {/* Product: chips in the same language as the tags on the product cards. */}
      <fieldset>
        <legend className="eyebrow flex flex-wrap items-center gap-2 text-[color:var(--brand-blue)]">
          Which product
          <span className="normal-case tracking-normal text-[color:var(--brand-ink)]/40">
            optional, tap again to clear
          </span>
        </legend>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {PRODUCT_OPTIONS.map((option) => (
            <label key={option.value} className="group cursor-pointer">
              {/* Controlled, so it can be turned off again. Clicking an
                  unchecked radio fires change then click, and `product` still
                  holds the previous value at that point, so the click handler
                  correctly does nothing. Clicking a checked one fires only
                  click — which is the case that clears it. */}
              <input
                type="radio"
                name="product"
                value={option.value}
                checked={product === option.value}
                onChange={() => setProduct(option.value)}
                onClick={() => {
                  if (product === option.value) setProduct("");
                }}
                className="peer sr-only"
              />
              <span
                className={cn(
                  "flex min-h-[42px] items-center border bg-white px-4 py-2 text-xs font-semibold tracking-wide",
                  "border-[color:var(--brand-ink)]/15 text-[color:var(--brand-ink)]/65",
                  "transition-all duration-300 group-hover:border-[color:var(--brand-blue)]/40 group-hover:text-[color:var(--brand-blue)]",
                  "peer-checked:border-[color:var(--brand-blue)] peer-checked:bg-[color:var(--brand-blue)] peer-checked:text-white peer-checked:shadow-md",
                  "peer-focus-visible:ring-2 peer-focus-visible:ring-[color:var(--brand-blue)]/60",
                )}
              >
                {option.label}
              </span>
            </label>
          ))}
        </div>
        <FieldError id={`${field("product")}-error`} message={errors.product} />
      </fieldset>

      <div>
        <Label htmlFor={field("application")} optional>
          Where does it run
        </Label>
        <input
          id={field("application")}
          name="application"
          type="text"
          defaultValue={values?.application}
          placeholder="Continuous casting line, 300°C ambient, 24/7"
          className={cn(fieldClass(), "mt-3")}
        />
      </div>

      <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
        <Select
          id={field("volume")}
          name="volume"
          label="Volume"
          placeholder="Select a volume"
          options={VOLUMES}
          defaultValue={values?.volume}
          errors={errors}
        />
        <Select
          id={field("timeline")}
          name="timeline"
          label="Timeline"
          placeholder="Select a timeline"
          options={TIMELINES}
          defaultValue={values?.timeline}
          errors={errors}
        />
      </div>

      <div>
        <Label htmlFor={field("drawingUrl")} optional>
          Link to a drawing or spec
        </Label>
        <input
          id={field("drawingUrl")}
          name="drawingUrl"
          type="url"
          defaultValue={values?.drawingUrl}
          placeholder="https://drive.company.com/part-4471"
          aria-invalid={Boolean(errors.drawingUrl)}
          aria-describedby={errors.drawingUrl ? `${field("drawingUrl")}-error` : undefined}
          className={cn(fieldClass(Boolean(errors.drawingUrl)), "mt-3")}
        />
        <FieldError id={`${field("drawingUrl")}-error`} message={errors.drawingUrl} />
      </div>

      <div>
        <div className="flex items-baseline justify-between gap-4">
          <Label htmlFor={field("message")}>The problem</Label>
          <span className="text-[10px] font-medium tracking-wide text-[color:var(--brand-blue)]/70">
            {count.toLocaleString()} / {MESSAGE_MAX.toLocaleString()}
          </span>
        </div>
        <textarea
          id={field("message")}
          name="message"
          rows={6}
          maxLength={MESSAGE_MAX}
          defaultValue={values?.message}
          onChange={(e) => setCount(e.target.value.length)}
          placeholder="The seal fails at around 900 hours. Duty cycle, material and the drawing number if you have them, or just describe what keeps breaking."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${field("message")}-error` : undefined}
          className={cn(fieldClass(Boolean(errors.message)), "mt-3 resize-y leading-relaxed")}
        />
        <FieldError id={`${field("message")}-error`} message={errors.message} />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input type="checkbox" name="consent" className="peer sr-only" />
          <span
            className={cn(
              "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-[color:var(--brand-blue)]/30 bg-white",
              "transition-colors duration-300",
              "peer-checked:border-[color:var(--brand-blue)] peer-checked:bg-[color:var(--brand-blue)]",
              "peer-focus-visible:ring-2 peer-focus-visible:ring-[color:var(--brand-blue)]/60",
              "peer-checked:[&>svg]:opacity-100",
              errors.consent && "border-[#c81e1e]/70",
            )}
          >
            <Check
              size={12}
              strokeWidth={3.5}
              className="text-white opacity-0 transition-opacity"
            />
          </span>
          <span className="text-xs font-medium leading-relaxed text-[color:var(--brand-ink)]/70">
            {SITE_NAME} may store these details and contact me about this inquiry. We
            do not sell or share them.{" "}
            <a
              href="/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[color:var(--brand-blue)] underline underline-offset-2"
            >
              Privacy Policy
            </a>
          </span>
        </label>
        <FieldError id={`${field("consent")}-error`} message={errors.consent} />
      </div>

      <div className="flex flex-col gap-4 border-t border-[color:var(--brand-blue)]/10 pt-8">
        <p className="text-xs font-medium text-[color:var(--brand-ink)]/50">
          An engineer, not a form, reads every inquiry that arrives.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="submit"
            disabled={pending}
            className={cn(
              "group flex items-center justify-between gap-4 bg-[color:var(--brand-blue)] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[color:var(--brand-blue)]/20",
              "transition-transform duration-300 hover:-translate-y-0.5",
              "disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0",
            )}
          >
            <span>{pending ? "Sending…" : "Send inquiry"}</span>
            <ArrowRight
              size={16}
              strokeWidth={2.5}
              className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#25D366]/20 transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[#20bd5a]"
          >
            <span>WhatsApp inquiry</span>
            <WhatsAppIcon
              size={16}
              className="shrink-0 text-white transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </form>
  );
}
