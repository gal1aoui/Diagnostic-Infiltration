import { Camera, Phone } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { getSiteSettings } from "@/lib/site-settings";

export async function CtaSection() {
  const settings = await getSiteSettings();

  return (
    <section className="border-t border-border bg-secondary/35 py-16">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">
          Avant de signer
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Faites relire le problème avant d'accepter des travaux coûteux.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-muted-foreground">
          Envoyez vos photos, votre commune et les devis reçus. Nous vous aidons
          à clarifier les prochaines décisions.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/contact#photos"
            className="inline-flex w-full items-center justify-center gap-2 rounded-[--radius] bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto"
          >
            <Camera size={15} weight="bold" />
            Envoyer des photos
          </Link>
          <a
            href={settings.phoneHref}
            className="inline-flex w-full items-center justify-center gap-2 rounded-[--radius] border border-border bg-background px-7 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted sm:w-auto"
          >
            <Phone size={15} weight="bold" />
            {settings.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
