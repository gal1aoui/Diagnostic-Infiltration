"use client";

import { Camera, Phone, WhatsappLogo } from "@phosphor-icons/react";
import Link from "next/link";

type StickyMobileCtaProps = {
  phoneHref: string;
  whatsappHref: string;
};

export function StickyMobileCta({
  phoneHref,
  whatsappHref,
}: StickyMobileCtaProps) {
  return (
    <aside
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border/70 bg-background/95 px-3 py-2.5 backdrop-blur-md md:hidden"
      aria-label="Actions de contact rapide"
    >
      <div className="flex items-center gap-2">
        <a
          href={phoneHref}
          className="flex flex-1 items-center justify-center gap-2 rounded-[--radius] bg-primary px-3 py-2.5 text-sm font-semibold text-primary-foreground transition-colors active:bg-primary/90"
        >
          <Phone size={15} weight="bold" />
          Appeler
        </a>

        <Link
          href="/contact#photos"
          className="flex flex-1 items-center justify-center gap-2 rounded-[--radius] border border-border bg-background px-3 py-2.5 text-sm font-semibold text-foreground transition-colors active:bg-muted"
        >
          <Camera size={15} weight="bold" />
          Photos
        </Link>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Envoyer des photos par WhatsApp"
          className="flex size-[42px] shrink-0 items-center justify-center rounded-[--radius] bg-[#25D366]/10 text-[#128C7E] transition-colors active:bg-[#25D366]/20"
        >
          <WhatsappLogo size={18} weight="fill" />
        </a>
      </div>
    </aside>
  );
}
