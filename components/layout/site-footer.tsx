import {
  Envelope,
  MapPin,
  Phone,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { REQUIRED_AREAS, REQUIRED_SERVICES } from "@/lib/brief-content";
import { getSiteSettings } from "@/lib/site-settings";

export async function SiteFooter() {
  const settings = await getSiteSettings();

  return (
    <footer className="border-t border-border/70 bg-secondary/35">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2 select-none">
              <span className="flex size-8 items-center justify-center rounded-[--radius] bg-primary text-[10px] font-bold tracking-wide text-primary-foreground">
                DI
              </span>
              <span className="text-sm font-semibold tracking-tight text-foreground">
                Diagnostic<span className="text-primary"> Infiltration</span>
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-muted-foreground">
              Avis indépendant avant travaux d'étanchéité, recherche de fuite et
              analyse de devis pour propriétaires, PPE, régies et investisseurs.
            </p>

            <div className="mt-5 space-y-2">
              <a
                href={settings.phoneHref}
                className="flex items-center gap-2 text-sm text-foreground/80 transition-colors hover:text-primary"
              >
                <Phone size={13} weight="bold" />
                {settings.phone}
              </a>
              <a
                href={settings.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-foreground/80 transition-colors hover:text-[#128C7E]"
              >
                <WhatsappLogo size={13} weight="fill" />
                Envoyer des photos
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-2 text-sm text-foreground/80 transition-colors hover:text-primary"
              >
                <Envelope size={13} weight="bold" />
                {settings.email}
              </a>
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin size={13} weight="bold" />
                Genève, Nyon, Morges, Lausanne
              </span>
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Services
            </h3>
            <ul className="space-y-2">
              {REQUIRED_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-foreground/75 transition-colors hover:text-primary"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Zones
            </h3>
            <ul className="space-y-2">
              {REQUIRED_AREAS.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/zones/${area.slug}`}
                    className="text-sm text-foreground/75 transition-colors hover:text-primary"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/zones"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  Toutes les zones
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Informations
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/blog", label: "Blog expertise" },
                { href: "/contact", label: "Demande d'analyse" },
                { href: "/mentions-legales", label: "Mentions légales" },
                { href: "/confidentialite", label: "Confidentialité" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/75 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border/70 pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {settings.businessName}. Tous
            droits réservés.
          </p>
          <p className="text-xs text-muted-foreground">
            Avis indépendant · Diagnostic · Aide à la décision
          </p>
        </div>
      </div>
    </footer>
  );
}
