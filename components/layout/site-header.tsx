import { Phone } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MobileNav } from "./mobile-nav";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Nos services" },
  { href: "/zones", label: "Zones d'intervention" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const PHONE = "+41 22 000 00 00";
const WHATSAPP = "+41220000000";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 select-none"
          aria-label="Diagnostic Infiltration — accueil"
        >
          {/* Geometric icon placeholder */}
          <span
            className="flex size-7 items-center justify-center rounded-[--radius] bg-primary text-[10px] font-bold text-primary-foreground tracking-wide"
            aria-hidden
          >
            DI
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-foreground sm:block">
            Diagnostic<span className="text-primary"> Infiltration</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden md:flex items-center gap-0.5"
          aria-label="Navigation principale"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-[--radius] px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={`tel:${PHONE.replace(/\s/g, "")}`}
            className="flex items-center gap-1.5 text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
          >
            <Phone size={14} weight="bold" />
            {PHONE}
          </a>
          <Button
            render={<Link href="/contact" />}
            size="sm"
            className="rounded-[--radius]"
          >
            Diagnostic gratuit
          </Button>
        </div>

        {/* Mobile menu trigger */}
        <MobileNav links={NAV_LINKS} phone={PHONE} whatsapp={WHATSAPP} />
      </div>
    </header>
  );
}
