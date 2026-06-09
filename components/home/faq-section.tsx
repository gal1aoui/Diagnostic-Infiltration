const FAQ = [
  {
    q: "Êtes-vous une entreprise d'étanchéité ?",
    a: "Non. Le positionnement est celui d'un spécialiste indépendant. L'objectif est de comprendre l'origine du problème et d'aider à décider avant d'engager des travaux.",
  },
  {
    q: "Pouvez-vous analyser un devis déjà reçu ?",
    a: "Oui. L'analyse de devis compare les hypothèses, les postes proposés et les points flous afin de savoir ce qui paraît nécessaire, excessif ou incomplet.",
  },
  {
    q: "Faut-il envoyer des photos ?",
    a: "Oui, si possible. Les photos des traces, fissures, zones touchées, plans ou devis aident à préparer le premier avis et à qualifier la demande.",
  },
  {
    q: "Dans quelles zones intervenez-vous ?",
    a: "La stratégie initiale cible Genève et les communes listées du canton de Vaud : Nyon, Gland, Rolle, Aubonne, Morges, Saint-Prex, Préverenges, Écublens, Pully et Lausanne.",
  },
  {
    q: "À qui s'adresse le service ?",
    a: "Aux propriétaires, PPE, régies et investisseurs immobiliers qui veulent comprendre une infiltration, une humidité persistante ou un défaut d'étanchéité avant travaux.",
  },
];

export function FaqSection() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">
            FAQ
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Questions fréquentes
          </h2>
        </div>

        <div className="divide-y divide-border rounded-[--radius] border border-border bg-background">
          {FAQ.map((item) => (
            <details
              key={item.q}
              className="group px-5 py-1 [&[open]>summary]:text-primary"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-medium text-foreground transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="shrink-0 text-muted-foreground transition-transform group-open:rotate-180">
                  ▾
                </span>
              </summary>
              <p className="pb-4 pt-1 text-sm leading-7 text-muted-foreground">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
