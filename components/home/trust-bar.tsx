import {
  Buildings,
  ClipboardText,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";

const STATS = [
  {
    icon: ShieldCheck,
    value: "0",
    label: "travaux vendus",
    detail: "avis sans conflit d'intérêt",
  },
  {
    icon: ClipboardText,
    value: "3",
    label: "décisions clarifiées",
    detail: "cause, urgence, budget",
  },
  {
    icon: Buildings,
    value: "GE/VD",
    label: "zone ciblée",
    detail: "Genève, Nyon, Morges, Lausanne",
  },
];

export function TrustBar() {
  return (
    <section className="border-y border-border/70 bg-secondary/35">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-1 divide-y divide-border/70 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-start gap-4 px-2 py-6 sm:px-6"
              >
                <Icon
                  size={22}
                  weight="duotone"
                  className="mt-1 shrink-0 text-accent"
                />
                <div>
                  <dt className="text-2xl font-semibold tracking-tight text-foreground">
                    {stat.value}
                  </dt>
                  <dd className="text-sm font-medium text-foreground">
                    {stat.label}
                  </dd>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {stat.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
