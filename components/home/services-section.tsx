import {
  Buildings,
  Drop,
  MagnifyingGlass,
  Thermometer,
  Waves,
} from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

const SERVICES = [
  {
    slug: "diagnostic-infiltration",
    title: "Diagnostic d'infiltration",
    description:
      "Identification précise de l'origine d'une infiltration d'eau dans votre bâtiment. Rapport détaillé avec recommandations.",
    icon: MagnifyingGlass,
  },
  {
    slug: "detection-fuites",
    title: "Détection de fuites",
    description:
      "Localisation de fuites invisibles dans vos canalisations, sol ou murs sans travaux destructifs.",
    icon: Drop,
  },
  {
    slug: "camera-thermique",
    title: "Caméra thermique",
    description:
      "Visualisation par infrarouge des zones humides et des ponts thermiques. Technologie de pointe, résultats immédiats.",
    icon: Thermometer,
  },
  {
    slug: "mesure-humidite",
    title: "Mesure d'humidité",
    description:
      "Cartographie précise du taux d'humidité dans vos murs, dalles et planchers. Suivi dans le temps.",
    icon: Waves,
  },
  {
    slug: "facade-toiture",
    title: "Façade & toiture",
    description:
      "Diagnostic des infiltrations par la façade, les joints, la toiture et les terrasses. Expertise bâtiment.",
    icon: Buildings,
  },
];

export function ServicesSection() {
  return (
    <section className="bg-secondary/30 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-12 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">
            Nos services
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Un diagnostic complet,
            <br className="hidden sm:block" /> sans démolition
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
            Nous utilisons les technologies les plus récentes pour localiser
            l&apos;origine de vos infiltrations avec précision.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col rounded-[--radius] border border-border bg-background p-6 transition-shadow hover:shadow-sm"
              >
                <div className="mb-4 flex size-10 items-center justify-center rounded-[--radius] bg-primary/8 text-primary transition-colors group-hover:bg-primary/12">
                  <Icon size={20} weight="duotone" />
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <span className="mt-4 text-xs font-medium text-primary transition-colors group-hover:underline">
                  En savoir plus →
                </span>
              </Link>
            );
          })}

          {/* Contact CTA card */}
          <div className="flex flex-col justify-between rounded-[--radius] border border-primary/20 bg-primary/5 p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                Pas sûr ?
              </p>
              <h3 className="mt-2 text-base font-semibold text-foreground">
                Décrivez votre problème
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Appelez-nous ou envoyez une demande. Nous vous orientons
                gratuitement.
              </p>
            </div>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center justify-center rounded-[--radius] bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Contact gratuit
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
