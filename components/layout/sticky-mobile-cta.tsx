"use client";

import { Phone, WhatsappLogo } from "@phosphor-icons/react";
import Link from "next/link";

const PHONE = "+41 22 000 00 00";
const WHATSAPP = "+41220000000";

export function StickyMobileCta() {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-border/60 bg-background/95 backdrop-blur-sm px-3 py-2.5 safe-bottom"
      role="complementary"
      aria-label="Actions de contact rapide"
    >
      <div className="flex items-center gap-2">
        <a
          href={`tel:${PHONE.replace(/\s/g, "")}`}
          className="flex flex-1 items-center justify-center gap-2 rounded-[--radius] bg-primary px-3 py-2.5 text-sm font-semibold text-primary-foreground transition-colors active:bg-primary/90"
        >
          <Phone size={15} weight="bold" />
          Appeler
        </a>

        <Link
          href="/contact"
          className="flex flex-1 items-center justify-center gap-2 rounded-[--radius] border border-border bg-background px-3 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted active:bg-muted"
        >
          Diagnostic gratuit
        </Link>

        <a
          href={`https://wa.me/${WHATSAPP.replace(/[^0-9]/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="flex size-[42px] shrink-0 items-center justify-center rounded-[--radius] bg-[#25D366]/10 text-[#128C7E] transition-colors active:bg-[#25D366]/20"
        >
          <WhatsappLogo size={18} weight="fill" />
        </a>
      </div>
    </div>
  );
}
