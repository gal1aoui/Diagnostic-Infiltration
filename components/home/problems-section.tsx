import { COMMON_PROBLEMS } from "@/lib/brief-content";

export function ProblemsSection() {
  return (
    <section className="bg-secondary/35 py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[360px_minmax(0,1fr)]">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">
              Problèmes courants
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              La cause réelle n'est pas toujours là où l'eau apparaît.
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Le diagnostic évite de traiter uniquement le symptôme visible et
              aide à comprendre le trajet de l'eau dans le bâtiment.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {COMMON_PROBLEMS.map((problem) => {
              const Icon = problem.icon;
              return (
                <div
                  key={problem.label}
                  className="flex items-center gap-3 rounded-[--radius] border border-border bg-background p-4"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-[--radius] bg-accent/10 text-accent">
                    <Icon size={18} weight="duotone" />
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {problem.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
