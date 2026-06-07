import { Phone } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

const PHONE = "+41 22 000 00 00";

export function CtaSection() {
  return (
    <section className="bg-primary py-16">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold tracking-tight text-primary-foreground sm:text-3xl">
          Besoin d&apos;un expert rapidement ?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base text-primary-foreground/80">
          Décrivez votre problème d&apos;infiltration. Nous vous répondons dans
          la journée et intervenons sous 48h.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a
            href={`tel:${PHONE.replace(/\s/g, "")}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-[--radius] bg-primary-foreground px-7 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary-foreground/90 sm:w-auto"
          >
            <Phone size={15} weight="bold" />
            {PHONE}
          </a>
          <Link
            href="/contact"
            className="inline-flex w-full items-center justify-center rounded-[--radius] border border-primary-foreground/30 px-7 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:border-primary-foreground/60 hover:bg-primary-foreground/10 sm:w-auto"
          >
            Demander un diagnostic gratuit
          </Link>
        </div>
      </div>
    </section>
  );
}
