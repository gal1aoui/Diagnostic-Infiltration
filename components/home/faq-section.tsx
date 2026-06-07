const FAQ = [
  {
    q: "Qu'est-ce qu'un diagnostic d'infiltration ?",
    a: "C'est une inspection technique qui identifie l'origine exacte d'une infiltration d'eau dans un bâtiment — toit, façade, sous-sol, salle de bain, etc. — à l'aide d'outils non-destructifs (caméra thermique, humidimètre, endoscope).",
  },
  {
    q: "Intervenez-vous sans faire de travaux destructifs ?",
    a: "Oui. Notre approche est 100% non-destructive. Nous localisons le problème sans démolir ni percer. Le rapport précise ensuite les seuls travaux nécessaires, ce qui évite les réparations inutiles.",
  },
  {
    q: "Dans quels délais intervenez-vous ?",
    a: "Nous intervenons généralement dans les 24 à 48h suivant votre demande. En cas d'urgence (dégât des eaux actif), contactez-nous directement par téléphone.",
  },
  {
    q: "Quelles zones géographiques couvrez-vous ?",
    a: "Nous intervenons sur tout le canton de Genève, Lausanne, le Vaud, ainsi que Nyon, Morges, Yverdon et les communes environnantes. Contactez-nous pour les zones plus éloignées.",
  },
  {
    q: "Le diagnostic inclut-il un rapport écrit ?",
    a: "Oui. À l'issue de chaque intervention, nous remettons un rapport technique illustré (photos, cartographie des zones humides, schémas) avec nos conclusions et préconisations.",
  },
  {
    q: "Peut-on utiliser le rapport pour une assurance ou une régie ?",
    a: "Absolument. Le rapport est signé par un expert certifié et peut être soumis à votre assurance, votre régie ou un tribunal dans le cadre d'un litige.",
  },
];

export function FaqSection() {
  return (
    <section className="py-20">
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
              <p className="pb-4 pt-1 text-sm leading-relaxed text-muted-foreground">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
