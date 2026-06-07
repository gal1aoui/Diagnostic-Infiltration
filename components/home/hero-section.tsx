import { CheckCircle, MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

const PHONE = "+41 22 000 00 00";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Subtle grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-foreground) 1px, transparent 1px), linear-gradient(90deg, var(--color-foreground) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/70 bg-secondary/60 px-3 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-accent" />
            25+ ans d&apos;expérience · Interventions non-destructives
          </div>

          {/* Headline */}
          <h1 className="text-4xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Expert en diagnostic
            <br />
            <span className="text-primary">
              d&apos;infiltrations d&apos;eau
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Détection précise de fuites invisibles et d&apos;infiltrations
            d&apos;eau — sans démolition. Caméra thermique, mesure
            d&apos;humidité, rapport d&apos;expertise.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-[--radius] bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto"
            >
              Diagnostic gratuit
            </Link>
            <Link
              href="/services"
              className="inline-flex w-full items-center justify-center rounded-[--radius] border border-border bg-background px-7 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted sm:w-auto"
            >
              Nos services →
            </Link>
          </div>

          {/* Trust signals */}
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-6">
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin size={14} weight="bold" className="text-accent" />
              Genève · Lausanne · Vaud
            </span>
            <span className="hidden text-border sm:block">|</span>
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <CheckCircle size={14} weight="fill" className="text-accent" />
              Intervention rapide
            </span>
            <span className="hidden text-border sm:block">|</span>
            <a
              href={`tel:${PHONE.replace(/\s/g, "")}`}
              className="flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              <Phone size={14} weight="bold" />
              {PHONE}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
