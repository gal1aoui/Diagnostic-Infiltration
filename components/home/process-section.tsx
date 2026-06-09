import {
  Binoculars,
  ClipboardText,
  FileMagnifyingGlass,
} from "@phosphor-icons/react/dist/ssr";
import { PROOF_POINTS } from "@/lib/brief-content";

const STEPS = [
  {
    number: "01",
    icon: ClipboardText,
    title: "Situation et documents",
    description:
      "Photos, symptômes, commune, historique et devis existants sont relus avant de conseiller la suite.",
  },
  {
    number: "02",
    icon: Binoculars,
    title: "Lecture technique",
    description:
      "Terrasse, balcon, toiture, façade, drainage ou sous-sol sont analysés comme un système complet.",
  },
  {
    number: "03",
    icon: FileMagnifyingGlass,
    title: "Avis indépendant",
    description:
      "Vous obtenez une synthèse claire : cause probable, risques, questions à poser et priorité de décision.",
  },
];

export function ProcessSection() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">
            Méthode
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Une analyse structurée avant toute décision.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[--radius] border border-border bg-border md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="bg-background p-6">
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {step.number}
                  </span>
                  <Icon size={24} weight="duotone" className="text-primary" />
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {PROOF_POINTS.map((point) => {
            const Icon = point.icon;
            return (
              <div
                key={point.title}
                className="rounded-[--radius] border border-border bg-secondary/30 p-5"
              >
                <Icon size={22} weight="duotone" className="text-accent" />
                <h3 className="mt-4 text-sm font-semibold tracking-tight text-foreground">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
