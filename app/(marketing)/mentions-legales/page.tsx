import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/site-settings";

export const metadata: Metadata = {
  title: "Mentions légales | Diagnostic Infiltration",
  description: "Mentions légales du site Diagnostic Infiltration.",
};

export default async function LegalPage() {
  const settings = await getSiteSettings();

  return (
    <section className="py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
          Informations
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Mentions légales
        </h1>

        <div className="mt-8 space-y-6 rounded-[--radius] border border-border bg-background p-6 text-sm leading-7 text-muted-foreground">
          <div>
            <h2 className="text-base font-semibold text-foreground">
              Éditeur du site
            </h2>
            <p className="mt-2">
              {settings.businessName}
              <br />
              {settings.address}
              <br />
              {settings.email}
            </p>
          </div>

          <div>
            <h2 className="text-base font-semibold text-foreground">
              Objet du site
            </h2>
            <p className="mt-2">
              Le site présente un service de diagnostic d'infiltration,
              recherche de fuite, analyse de devis et aide à la décision avant
              travaux. Les informations publiées ne remplacent pas une analyse
              technique sur site.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
