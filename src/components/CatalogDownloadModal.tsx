"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { ArrowRight, Check, Download, FileText, X } from "lucide-react";
import { submitCatalogDownload } from "@/app/inquiry/actions";
import type { CatalogRequestFormState } from "@/lib/inquiry";
import { CATALOG_PDF } from "@/lib/site";
import { cn } from "@/utils/cn";

const LOCAL_INITIAL_STATE: CatalogRequestFormState = {
  status: "idle",
  message: "",
  errors: {},
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface CatalogModalContextValue {
  openCatalogModal: () => void;
  closeCatalogModal: () => void;
}

const CatalogModalContext = createContext<CatalogModalContextValue>({
  openCatalogModal: () => {},
  closeCatalogModal: () => {},
});

export function useCatalogModal() {
  return useContext(CatalogModalContext);
}

const FIELD_BASE =
  "w-full rounded-none border bg-white px-4 py-3 text-base font-medium text-[color:var(--brand-ink)] outline-none transition-colors duration-200 placeholder:text-[color:var(--brand-ink)]/35 focus:border-[color:var(--brand-blue)] focus:ring-1 focus:ring-[color:var(--brand-blue)] shadow-sm md:text-sm";

function triggerCatalogDownload() {
  const link = document.createElement("a");
  link.href = CATALOG_PDF.href;
  link.download = CATALOG_PDF.filename;
  link.setAttribute("data-catalog-direct", "true");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function CatalogDialogForm({
  onClose,
  titleId,
}: {
  onClose: () => void;
  titleId: string;
}) {
  const uid = useId();
  const pathname = usePathname();
  const nameInputRef = useRef<HTMLInputElement>(null);
  const downloadedRef = useRef(false);

  const [state, setState] = useState<CatalogRequestFormState>(LOCAL_INITIAL_STATE);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 40);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (state.status === "success" && !downloadedRef.current) {
      downloadedRef.current = true;
      triggerCatalogDownload();
    }
  }, [state.status]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    downloadedRef.current = false;
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();

    const errors: CatalogRequestFormState["errors"] = {};
    if (name.length < 2) errors.name = "Please enter your name.";
    if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email address.";

    if (Object.keys(errors).length > 0) {
      setState({
        status: "error",
        message: "Please enter your name and a valid email address.",
        errors,
        values: { name, email },
      });
      return;
    }

    setPending(true);
    try {
      const result = await submitCatalogDownload(LOCAL_INITIAL_STATE, formData);
      if (result && typeof result.status === "string") {
        setState(result);
      } else {
        setState({
          status: "success",
          message: "Here is your catalog PDF.",
          errors: {},
          values: { name, email },
        });
      }
    } catch {
      setState({
        status: "error",
        message: "Unable to submit request right now. Please try again.",
        errors: {},
        values: { name, email },
      });
    } finally {
      setPending(false);
    }
  }

  if (state.status === "success") {
    return (
      <div className="space-y-6">
        <div className="flex items-start gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-[color:var(--brand-blue)] text-white shadow-sm">
            <Check size={20} strokeWidth={3} />
          </span>
          <div>
            <span className="font-orbitron block text-[10px] font-bold uppercase tracking-[0.2em] text-[#f97316]">
              Catalog PDF
            </span>
            <h2
              id={titleId}
              className="mt-1 text-xl font-black tracking-tight text-[color:var(--brand-ink)]"
            >
              Thank you{state.values?.name ? `, ${state.values.name}` : ""}.
            </h2>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-[color:var(--brand-ink)]/75">
          Here is your catalog PDF. You can download it using the button below if it does not start automatically.
        </p>

        <div className="flex items-center justify-center border-t border-[color:var(--brand-ink)]/10 pt-5">
          <a
            href={CATALOG_PDF.href}
            download={CATALOG_PDF.filename}
            data-catalog-direct="true"
            className="inline-flex items-center gap-2 rounded-none border border-[color:var(--brand-blue)] bg-[color:var(--brand-blue)] px-7 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#003cc0]"
          >
            <Download size={14} strokeWidth={2.2} />
            <span>Download PDF</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <div className="flex items-center gap-2">
          <FileText size={14} strokeWidth={2.2} className="text-[#f97316]" />
          <span className="font-orbitron text-[10px] font-bold uppercase tracking-[0.22em] text-[#f97316]">
            Equipment Catalog · PDF
          </span>
        </div>
        <h2
          id={titleId}
          className="mt-2 text-xl font-black tracking-tight text-[color:var(--brand-ink)] sm:text-2xl"
        >
          Download Portfolio Catalog
        </h2>
        <p className="mt-1.5 text-sm font-light leading-relaxed text-[color:var(--brand-ink)]/70">
          Enter your name and email to download the catalog PDF.
        </p>
      </div>

      {/* Honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <input type="hidden" name="sourcePath" value={pathname || "/"} />

      {state.status === "error" && state.message && (
        <div
          role="alert"
          className="rounded-none border border-[#c81e1e]/40 bg-[#c81e1e]/5 px-4 py-2.5 text-xs font-medium text-[#c81e1e]"
        >
          {state.message}
        </div>
      )}

      <div>
        <label
          htmlFor={`${uid}-name`}
          className="eyebrow flex items-center gap-2 text-[color:var(--brand-blue)]"
        >
          Your name
        </label>
        <input
          ref={nameInputRef}
          id={`${uid}-name`}
          name="name"
          type="text"
          required
          autoComplete="name"
          defaultValue={state.values?.name}
          placeholder="Rajesh Patel"
          aria-invalid={Boolean(state.errors.name)}
          className={cn(
            FIELD_BASE,
            "mt-2",
            state.errors.name
              ? "border-[#c81e1e]/60 focus:border-[#c81e1e] focus:ring-[#c81e1e]"
              : "border-[color:var(--brand-ink)]/15",
          )}
        />
        {state.errors.name && (
          <p className="mt-1.5 text-xs font-medium text-[#c81e1e]">
            {state.errors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor={`${uid}-email`}
          className="eyebrow flex items-center gap-2 text-[color:var(--brand-blue)]"
        >
          Email address
        </label>
        <input
          id={`${uid}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          defaultValue={state.values?.email}
          placeholder="name@company.com"
          aria-invalid={Boolean(state.errors.email)}
          className={cn(
            FIELD_BASE,
            "mt-2",
            state.errors.email
              ? "border-[#c81e1e]/60 focus:border-[#c81e1e] focus:ring-[#c81e1e]"
              : "border-[color:var(--brand-ink)]/15",
          )}
        />
        {state.errors.email && (
          <p className="mt-1.5 text-xs font-medium text-[#c81e1e]">
            {state.errors.email}
          </p>
        )}
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-[color:var(--brand-ink)]/10 pt-5 sm:flex-row sm:items-center sm:justify-center">
        <button
          type="button"
          onClick={onClose}
          disabled={pending}
          className="inline-flex w-full items-center justify-center rounded-none border border-[color:var(--brand-ink)]/25 bg-white px-6 py-3 text-sm font-bold text-[color:var(--brand-ink)] transition-colors hover:border-[color:var(--brand-ink)] hover:bg-slate-100 disabled:opacity-50 sm:w-auto"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex w-full items-center justify-center gap-3 rounded-none border border-[color:var(--brand-blue)] bg-[color:var(--brand-blue)] px-7 py-3 text-sm font-bold text-white shadow-md shadow-[color:var(--brand-blue)]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#003cc0] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:w-auto"
        >
          <span>{pending ? "Preparing PDF..." : "Submit"}</span>
          <ArrowRight
            size={15}
            strokeWidth={2.5}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </button>
      </div>
    </form>
  );
}

export function CatalogModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const titleId = useId();
  const lenis = useLenis();

  const openCatalogModal = useCallback(() => {
    setFormKey((k) => k + 1);
    setOpen(true);
  }, []);

  const closeCatalogModal = useCallback(() => {
    setOpen(false);
  }, []);

  // Intercept any direct anchor link pointing to the Catalog PDF unless explicitly marked as direct.
  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      if (anchor.dataset.catalogDirect === "true") return;

      const href = anchor.getAttribute("href") ?? "";
      if (href === CATALOG_PDF.href || href.endsWith(`/${CATALOG_PDF.filename}`)) {
        e.preventDefault();
        openCatalogModal();
      }
    };

    document.addEventListener("click", onDocumentClick, true);
    return () => document.removeEventListener("click", onDocumentClick, true);
  }, [openCatalogModal]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, lenis]);

  return (
    <CatalogModalContext.Provider value={{ openCatalogModal, closeCatalogModal }}>
      {children}

      {open && (
        <div
          id="catalog-modal-dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <div
            aria-hidden="true"
            onClick={closeCatalogModal}
            className="fixed inset-0 bg-[color:var(--brand-ink)]/75 backdrop-blur-sm"
          />

          {/* Rectangular Inquiry-Style Dialog Surface */}
          <div className="relative z-10 w-full max-w-lg rounded-none border border-[color:var(--brand-ink)]/15 bg-[#f8fafc] shadow-2xl">
            <button
              type="button"
              onClick={closeCatalogModal}
              aria-label="Close catalog request"
              className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-none bg-[#ef4444] text-white transition-colors hover:bg-[#dc2626]"
            >
              <X size={18} strokeWidth={2.6} />
            </button>

            <div className="p-6 sm:p-8">
              <CatalogDialogForm
                key={formKey}
                onClose={closeCatalogModal}
                titleId={titleId}
              />
            </div>
          </div>
        </div>
      )}
    </CatalogModalContext.Provider>
  );
}

/**
 * Clickable button wrapper for Server Components (e.g. Sitemap) that opens
 * the Catalog PDF gate modal cleanly on click.
 */
export function CatalogDownloadTrigger({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const { openCatalogModal } = useCatalogModal();
  return (
    <button
      type="button"
      onClick={openCatalogModal}
      className={cn("w-full text-left", className)}
    >
      {children}
    </button>
  );
}
