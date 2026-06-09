import {
  Clock,
  FileText,
  MapPin,
  Phone,
  ShieldCheck,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/forms/contact-form";
import { REQUIRED_AREAS, REQUIRED_SERVICES } from "@/lib/brief-content";
import { getSiteSettings } from "@/lib/site-settings";

export const metadata: Metadata = {
  title: "Demande d'analyse infiltration | Diagnostic Infiltration",
  description:
    "Envoyez vos photos et demandez un avis indépendant avant travaux d'étanchéité à Genève, Nyon, Morges ou Lausanne.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const serviceOptions = REQUIRED_SERVICES.map((service) => ({
    value: service.slug,
    label: service.title,
  }));
  const areaOptions = REQUIRED_AREAS.map((area) => ({
    value: area.slug,
    label: `${area.name} (${area.canton})`,
  }));

  return (
    <div className="bg-background py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
            Demande d'analyse
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Obtenez un avis indépendant avant de signer un devis.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            Décrivez l'infiltration, joignez quelques photos et indiquez votre
            commune. Nous vous aidons à comprendre la situation avant d'engager
            des travaux coûteux.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="rounded-[--radius] border border-border bg-background p-5 shadow-sm sm:p-8">
            <Suspense>
              <ContactForm services={serviceOptions} areas={areaOptions} />
            </Suspense>
          </div>

          <aside className="space-y-4">
            <div className="rounded-[--radius] border border-border bg-secondary/35 p-5">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                Contact direct
              </h2>
              <div className="mt-4 space-y-3">
                <a
                  href={settings.phoneHref}
                  className="flex items-center gap-3 text-sm font-medium text-foreground transition-colors hover:text-primary"
                >
                  <Phone size={16} weight="bold" className="text-accent" />
                  {settings.phone}
                </a>
                <a
                  href={settings.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm font-medium text-foreground transition-colors hover:text-[#128C7E]"
                >
                  <WhatsappLogo
                    size={16}
                    weight="fill"
                    className="text-[#128C7E]"
                  />
                  Envoyer vos photos par WhatsApp
                </a>
              </div>
            </div>

            {[
              {
                icon: ShieldCheck,
                title: "Avis indépendant",
                text: "Nous analysons avant de prescrire des travaux.",
              },
              {
                icon: FileText,
                title: "Photos utiles",
                text: "Ajoutez traces, fissures, devis ou zones touchées.",
              },
              {
                icon: Clock,
                title: "Retour rapide",
                text: "Priorité aux demandes documentées et localisées.",
              },
              {
                icon: MapPin,
                title: "Zone initiale",
                text: "Genève, Nyon, Gland, Rolle, Morges et Lausanne.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[--radius] border border-border bg-background p-5"
                >
                  <div className="flex items-start gap-3">
                    <Icon
                      size={18}
                      weight="duotone"
                      className="mt-0.5 text-primary"
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </aside>
        </div>
      </div>
    </div>
  );
}
