import { CheckCircle } from "@phosphor-icons/react/dist/ssr";

const QUOTES = ["CHF 18'000", "CHF 42'000", "CHF 75'000"];

export function DecisionSection() {
  return (
    <section className="bg-primary py-20 text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_460px] lg:px-8">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary-foreground/65">
            Pourquoi les devis sont si différents
          </p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Un même problème peut générer trois budgets très différents.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-primary-foreground/78">
            Sans diagnostic indépendant, il est difficile de savoir si un devis
            traite la cause réelle, une hypothèse trop large ou seulement une
            partie du problème.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {QUOTES.map((quote) => (
              <div
                key={quote}
                className="rounded-[--radius] border border-primary-foreground/18 bg-primary-foreground/8 p-4"
              >
                <p className="text-2xl font-semibold tracking-tight">{quote}</p>
                <p className="mt-1 text-xs text-primary-foreground/65">
                  pour un même symptôme apparent
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[--radius] border border-primary-foreground/18 bg-primary-foreground p-6 text-primary shadow-2xl shadow-black/10">
          <h3 className="text-lg font-semibold tracking-tight">
            Notre mission
          </h3>
          <ul className="mt-5 space-y-4">
            {[
              "Comprendre ce qui est réellement nécessaire.",
              "Comparer les hypothèses techniques avant signature.",
              "Éviter les travaux coûteux mal ciblés.",
              "Préparer les bonnes questions aux entreprises.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm">
                <CheckCircle
                  size={16}
                  weight="fill"
                  className="mt-0.5 shrink-0 text-accent"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
