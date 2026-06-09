import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/site-settings";

export const metadata: Metadata = {
  title: "Confidentialité | Diagnostic Infiltration",
  description:
    "Politique de confidentialité du formulaire de demande d'analyse infiltration.",
};

export default async function PrivacyPage() {
  const settings = await getSiteSettings();

  return (
    <section className="py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
          Données personnelles
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Confidentialité
        </h1>

        <div className="mt-8 space-y-6 rounded-[--radius] border border-border bg-background p-6 text-sm leading-7 text-muted-foreground">
          <p>
            Les informations transmises via le formulaire, y compris les photos
            jointes, servent uniquement à préparer et traiter votre demande
            d'analyse.
          </p>
          <p>
            Les photos de problèmes d'infiltration sont conservées dans un
            espace privé, non indexé publiquement, et accessibles uniquement aux
            administrateurs du site.
          </p>
          <p>
            Pour toute demande relative à vos données, contactez{" "}
            <a
              href={`mailto:${settings.email}`}
              className="font-medium text-primary hover:underline"
            >
              {settings.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
