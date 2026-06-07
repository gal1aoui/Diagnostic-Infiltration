import {
  Clock,
  MapPin,
  SealCheck,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";

const STATS = [
  { icon: SealCheck, value: "25+", label: "ans d'expérience" },
  { icon: Clock, value: "48h", label: "délai moyen d'intervention" },
  { icon: MapPin, value: "5", label: "cantons couverts" },
  { icon: ShieldCheck, value: "100%", label: "non-destructif" },
];

export function TrustBar() {
  return (
    <div className="border-y border-border/60 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 gap-px lg:grid-cols-4">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-center gap-3 px-4 py-6 sm:px-6"
              >
                <Icon
                  size={20}
                  weight="duotone"
                  className="shrink-0 text-accent"
                />
                <div>
                  <dt className="text-xl font-semibold text-foreground">
                    {stat.value}
                  </dt>
                  <dd className="text-xs text-muted-foreground">
                    {stat.label}
                  </dd>
                </div>
              </div>
            );
          })}
        </dl>
      </div>
    </div>
  );
}
