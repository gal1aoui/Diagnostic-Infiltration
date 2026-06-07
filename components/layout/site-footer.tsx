import {
  Envelope,
  MapPin,
  Phone,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

const PHONE = "+41 22 000 00 00";
const WHATSAPP = "+41220000000";
const EMAIL = "contact@diagnostic-infiltration.ch";

const services = [
  {
    href: "/services/diagnostic-infiltration",
    label: "Diagnostic infiltration",
  },
  { href: "/services/detection-fuites", label: "Détection de fuites" },
  { href: "/services/camera-thermique", label: "Caméra thermique" },
  { href: "/services/mesure-humidite", label: "Mesure d'humidité" },
  { href: "/services/facade-toiture", label: "Façade & toiture" },
];

const zones = [
  { href: "/zones/geneve", label: "Genève" },
  { href: "/zones/lausanne", label: "Lausanne" },
  { href: "/zones/vaud", label: "Vaud" },
  { href: "/zones/nyon", label: "Nyon" },
  { href: "/zones/morges", label: "Morges" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 select-none">
              <span className="flex size-7 items-center justify-center rounded-[--radius] bg-primary text-[10px] font-bold text-primary-foreground">
                DI
              </span>
              <span className="text-sm font-semibold tracking-tight text-foreground">
                Diagnostic<span className="text-primary"> Infiltration</span>
              </span>
            </Link>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground max-w-56">
              Expert en diagnostic d'infiltrations et détection de fuites
              invisibles. 25+ ans d'expérience.
            </p>

            <div className="mt-5 space-y-2">
              <a
                href={`tel:${PHONE.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-sm text-foreground/80 hover:text-primary transition-colors"
              >
                <Phone size={13} weight="bold" />
                {PHONE}
              </a>
              <a
                href={`https://wa.me/${WHATSAPP.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-foreground/80 hover:text-[#128C7E] transition-colors"
              >
                <WhatsappLogo size={13} weight="fill" />
                WhatsApp
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-2 text-sm text-foreground/80 hover:text-primary transition-colors"
              >
                <Envelope size={13} weight="bold" />
                {EMAIL}
              </a>
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin size={13} weight="bold" />
                Genève, Vaud et environs
              </span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
              Nos services
            </h3>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-sm text-foreground/75 hover:text-primary transition-colors"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Zones */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
              Zones d'intervention
            </h3>
            <ul className="space-y-2">
              {zones.map((z) => (
                <li key={z.href}>
                  <Link
                    href={z.href}
                    className="text-sm text-foreground/75 hover:text-primary transition-colors"
                  >
                    {z.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/zones"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  Toutes les zones →
                </Link>
              </li>
            </ul>
          </div>

          {/* Useful links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
              Informations
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/expertise", label: "Notre expertise" },
                { href: "/blog", label: "Blog & conseils" },
                { href: "/contact", label: "Contact" },
                { href: "/mentions-legales", label: "Mentions légales" },
                { href: "/confidentialite", label: "Confidentialité" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-foreground/75 hover:text-primary transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Diagnostic Infiltration. Tous
            droits réservés.
          </p>
          <p className="text-xs text-muted-foreground">
            Genève · Lausanne · Vaud · Nyon · Morges
          </p>
        </div>
      </div>
    </footer>
  );
}
