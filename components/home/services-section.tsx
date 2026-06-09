import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { REQUIRED_SERVICES } from "@/lib/brief-content";

export function ServicesSection() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">
            Services
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Diagnostic, expertise et aide à la décision.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            Le rôle n'est pas de vendre un chantier, mais de comprendre le
            problème, comparer les options et vous aider à décider.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[--radius] border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {REQUIRED_SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex min-h-[230px] flex-col bg-background p-6 transition-colors hover:bg-primary/[0.035]"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-[--radius] bg-primary/8 text-primary">
                    <Icon size={20} weight="duotone" />
                  </span>
                  <ArrowRight
                    size={15}
                    weight="bold"
                    className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                  />
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
                  {service.summary}
                </p>
              </Link>
            );
          })}

          <div className="flex min-h-[230px] flex-col justify-between bg-primary p-6 text-primary-foreground">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary-foreground/70">
                Vous avez déjà un devis ?
              </p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">
                Faites-le relire avant de signer.
              </h3>
              <p className="mt-3 text-sm leading-7 text-primary-foreground/80">
                Une analyse indépendante peut éviter des travaux incomplets,
                excessifs ou mal ciblés.
              </p>
            </div>
            <Link
              href="/contact#photos"
              className="mt-6 inline-flex items-center justify-center rounded-[--radius] bg-primary-foreground px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary-foreground/90"
            >
              Envoyer devis et photos
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
