import {
  ArrowRight,
  Camera,
  CheckCircle,
  MapPin,
  Phone,
} from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { AUDIENCES } from "@/lib/brief-content";
import { getSiteSettings } from "@/lib/site-settings";

export async function HeroSection() {
  const settings = await getSiteSettings();

  return (
    <section className="relative overflow-hidden border-b border-border/70 bg-background">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-18 lg:grid-cols-[minmax(0,1fr)_560px] lg:px-8 lg:py-20">
        <div className="flex flex-col justify-center">
          <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-[--radius] border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
            <span className="size-1.5 rounded-full bg-accent" />
            Avis indépendant avant travaux coûteux
          </div>

          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.7rem]">
            Expert en diagnostic d'infiltration d'eau à Genève, Nyon et
            Lausanne.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            Diagnostic indépendant, recherche de fuite et analyse de devis avant
            travaux. Nous aidons à comprendre l'origine réelle du problème avant
            d'engager des dizaines de milliers de francs.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-[--radius] bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Demander un diagnostic
              <ArrowRight size={15} weight="bold" />
            </Link>
            <Link
              href="/contact#photos"
              className="inline-flex items-center justify-center gap-2 rounded-[--radius] border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              <Camera size={15} weight="bold" />
              Envoyer des photos
            </Link>
            <a
              href={settings.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-[--radius] border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              <Phone size={15} weight="bold" />
              Être rappelé
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {AUDIENCES.map((audience) => (
              <span
                key={audience}
                className="rounded-[--radius] border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-muted-foreground"
              >
                {audience}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin size={14} weight="bold" className="text-accent" />
              Genève · Vaud · Nyon · Lausanne
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle size={14} weight="fill" className="text-accent" />
              Pas de vente de travaux
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[--radius] border border-border bg-muted shadow-2xl shadow-primary/10">
            <Image
              src="/brand/hero-diagnostic.png"
              alt="Outils de diagnostic, caméra thermique et plans de bâtiment"
              width={1680}
              height={960}
              priority
              className="aspect-[4/3] w-full object-cover lg:aspect-[7/6]"
            />
          </div>
          <div className="absolute -bottom-5 left-5 right-5 rounded-[--radius] border border-border bg-background/95 p-4 shadow-lg backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Aide à la décision
            </p>
            <p className="mt-1 text-sm leading-6 text-foreground">
              Avant d'accepter un devis de plusieurs milliers de francs, obtenez
              un avis indépendant.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
