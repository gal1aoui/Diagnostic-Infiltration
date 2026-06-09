import { Star } from "@phosphor-icons/react/dist/ssr";
import { eq } from "drizzle-orm";
import { connection } from "next/server";
import { db } from "@/lib/db";
import { testimonials } from "@/lib/db/schema";

const FALLBACK = [
  {
    id: -1,
    clientName: "Propriétaire PPE",
    locality: "Genève",
    rating: 5,
    quote:
      "Deux devis proposaient des travaux très différents. L'analyse indépendante nous a permis de comprendre les risques et de poser les bonnes questions avant l'assemblée.",
  },
  {
    id: -2,
    clientName: "Régie immobilière",
    locality: "Lausanne",
    rating: 5,
    quote:
      "Le rapport a clarifié l'origine probable de l'humidité et évité une intervention trop large sur une terrasse.",
  },
  {
    id: -3,
    clientName: "Investisseur",
    locality: "Nyon",
    rating: 5,
    quote:
      "Avant d'engager un budget important, nous avions besoin d'un avis sans conflit d'intérêt. La synthèse était claire et exploitable.",
  },
];

export async function TestimonialsSection() {
  await connection();

  const dbRows = await db
    .select({
      id: testimonials.id,
      clientName: testimonials.clientName,
      locality: testimonials.locality,
      rating: testimonials.rating,
      quote: testimonials.quote,
    })
    .from(testimonials)
    .where(eq(testimonials.isPublished, 1))
    .orderBy(testimonials.sortOrder)
    .limit(3)
    .catch(() => []);

  const items = dbRows.length > 0 ? dbRows : FALLBACK;

  return (
    <section className="bg-secondary/35 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">
            Confiance
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Des décisions plus claires avant travaux.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {items.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col rounded-[--radius] border border-border bg-background p-6"
            >
              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: item.rating ?? 5 }, (_, i) => i + 1).map(
                  (starNum) => (
                    <Star
                      key={starNum}
                      size={14}
                      weight="fill"
                      className="text-amber-400"
                    />
                  ),
                )}
              </div>

              <p className="flex-1 text-sm leading-7 text-foreground">
                “{item.quote}”
              </p>

              <footer className="mt-5 border-t border-border/70 pt-4">
                <cite className="not-italic">
                  <span className="text-sm font-medium text-foreground">
                    {item.clientName}
                  </span>
                  {item.locality && (
                    <span className="ml-1 text-xs text-muted-foreground">
                      · {item.locality}
                    </span>
                  )}
                </cite>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
