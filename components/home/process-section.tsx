import { Binoculars, FileText, Phone } from "@phosphor-icons/react/dist/ssr";

const STEPS = [
  {
    number: "01",
    icon: Phone,
    title: "Contact",
    description:
      "Décrivez votre problème par téléphone ou via le formulaire. Nous répondons sous 24h.",
  },
  {
    number: "02",
    icon: Binoculars,
    title: "Diagnostic sur site",
    description:
      "Un expert se déplace avec les équipements adaptés — caméra thermique, humidimètre, endoscope.",
  },
  {
    number: "03",
    icon: FileText,
    title: "Rapport & préconisations",
    description:
      "Vous recevez un rapport détaillé avec l'origine exacte du problème et les travaux à prévoir.",
  },
];

export function ProcessSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">
            Notre méthode
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Comment ça se passe ?
          </h2>
        </div>

        <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-3">
          {/* Connector line (desktop) */}
          <div className="absolute left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] top-8 hidden h-px bg-border sm:block" />

          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative text-center">
                <div className="relative mx-auto mb-5 flex size-16 items-center justify-center rounded-full border border-border bg-background shadow-sm">
                  <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">
                    {step.number}
                  </span>
                  <Icon size={22} weight="duotone" className="text-primary" />
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
