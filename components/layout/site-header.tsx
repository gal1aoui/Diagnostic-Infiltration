import { Camera, Phone } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getSiteSettings } from "@/lib/site-settings";
import { MobileNav } from "./mobile-nav";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/zones", label: "Zones" },
  { href: "/blog", label: "Expertise" },
  { href: "/contact", label: "Contact" },
];

export async function SiteHeader() {
  const settings = await getSiteSettings();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 select-none"
          aria-label="Diagnostic Infiltration - accueil"
        >
          <span
            className="flex size-8 shrink-0 items-center justify-center rounded-[--radius] bg-primary text-[10px] font-bold tracking-wide text-primary-foreground"
            aria-hidden
          >
            DI
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-foreground sm:block">
            Diagnostic<span className="text-primary"> Infiltration</span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-0.5 md:flex"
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

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={settings.phoneHref}
            className="flex items-center gap-1.5 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
          >
            <Phone size={14} weight="bold" />
            {settings.phone}
          </a>
          <Button
            render={<Link href="/contact" />}
            size="sm"
            className="rounded-[--radius]"
          >
            Demander une analyse
          </Button>
          <Button
            render={<Link href="/contact#photos" />}
            variant="outline"
            size="icon-sm"
            className="rounded-[--radius]"
            aria-label="Envoyer des photos"
          >
            <Camera size={15} weight="bold" />
          </Button>
        </div>

        <MobileNav
          links={NAV_LINKS}
          phone={settings.phone}
          phoneHref={settings.phoneHref}
          whatsappHref={settings.whatsappHref}
        />
      </div>
    </header>
  );
}
