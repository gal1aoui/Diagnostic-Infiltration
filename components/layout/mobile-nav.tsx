"use client";

import { Drawer } from "@base-ui/react/drawer";
import {
  ArrowRight,
  List,
  Phone,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface NavLink {
  href: string;
  label: string;
}

interface MobileNavProps {
  links: NavLink[];
  phone: string;
  phoneHref: string;
  whatsappHref: string;
}

export function MobileNav({
  links,
  phone,
  phoneHref,
  whatsappHref,
}: MobileNavProps) {
  const pathname = usePathname();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  return (
    <Drawer.Root swipeDirection="left" modal>
      <Drawer.Trigger
        className="md:hidden inline-flex size-9 items-center justify-center rounded-[--radius] text-foreground/70 hover:bg-muted hover:text-foreground transition-colors"
        aria-label="Ouvrir le menu"
      >
        <List size={20} weight="bold" />
      </Drawer.Trigger>

      <Drawer.Portal>
        <Drawer.Backdrop className="fixed inset-0 z-40 bg-foreground/25 backdrop-blur-xs transition-opacity duration-300 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />

        <Drawer.Popup className="fixed inset-y-0 left-0 z-50 flex h-full w-[min(320px,88vw)] flex-col overflow-y-auto bg-background shadow-2xl transition-transform duration-300 ease-out data-[starting-style]:translate-x-[-100%] data-[ending-style]:translate-x-[-100%]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border/60 px-5 py-4">
            <span className="text-sm font-semibold text-foreground">
              Diagnostic<span className="text-primary"> Infiltration</span>
            </span>
            <Drawer.Close
              ref={closeBtnRef}
              className="inline-flex size-8 items-center justify-center rounded-[--radius] text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              aria-label="Fermer le menu"
            >
              <X size={16} weight="bold" />
            </Drawer.Close>
          </div>

          {/* Nav links */}
          <nav className="flex-1 px-3 py-4">
            <ul className="space-y-0.5">
              {links.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Drawer.Close
                      render={
                        <Link
                          href={link.href}
                          className={cn(
                            "flex items-center justify-between rounded-[--radius] px-3 py-2.5 text-sm font-medium transition-colors",
                            isActive
                              ? "bg-primary/8 text-primary"
                              : "text-foreground/80 hover:bg-muted hover:text-foreground",
                          )}
                        />
                      }
                    >
                      {link.label}
                      {isActive && (
                        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />
                      )}
                    </Drawer.Close>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Contact CTAs */}
          <div className="border-t border-border/60 px-4 py-5 space-y-2.5">
            <Drawer.Close
              render={
                <a
                  href={phoneHref}
                  className="flex items-center gap-3 rounded-[--radius] bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  <Phone size={16} weight="bold" />
                  <span>
                    Appeler{" "}
                    <span className="font-normal opacity-80">{phone}</span>
                  </span>
                  <ArrowRight size={14} className="ml-auto" />
                </a>
              }
            />

            <Drawer.Close
              render={
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-[--radius] bg-[#25D366]/10 px-4 py-3 text-sm font-semibold text-[#128C7E] transition-colors hover:bg-[#25D366]/20"
                >
                  <WhatsappLogo size={16} weight="fill" />
                  Envoyer des photos
                  <ArrowRight size={14} className="ml-auto" />
                </a>
              }
            />

            <Drawer.Close
              render={
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 rounded-[--radius] border border-border px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                />
              }
            >
              Demander une analyse
            </Drawer.Close>
          </div>
        </Drawer.Popup>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
