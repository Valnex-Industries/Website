"use client";

import { useWhatsAppHref } from "@/lib/use-whatsapp-href";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

/**
 * Compact circular floating WhatsApp shortcut pinned in the bottom-right corner
 * of the homepage. Preserves attribution via `useWhatsAppHref`.
 */
export function FloatingWhatsAppButton() {
  const whatsapp = useWhatsAppHref();

  return (
    <a
      href={whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp inquiry"
      title="WhatsApp inquiry"
      className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform duration-200 hover:scale-105 hover:bg-[#20bd5a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#02102e] active:scale-95 sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon size={20} className="text-white" />
    </a>
  );
}
