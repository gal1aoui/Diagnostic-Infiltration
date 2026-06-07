import { Star } from "@phosphor-icons/react/dist/ssr";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { testimonials } from "@/lib/db/schema";

const FALLBACK = [
  {
    id: -1,
    clientName: "Jean-Marc D.",
    locality: "Genève",
    rating: 5,
    quote:
      "Infiltration mystérieuse depuis des mois. En une heure, le technicien a localisé exactement la fissure derrière le carrelage — sans casser quoi que ce soit. Rapport très professionnel.",
  },
  {
    id: -2,
    clientName: "Sophie M.",
    locality: "Lausanne",
    rating: 5,
    quote:
      "Notre copropriété avait une fuite dans les communs depuis des années. Grâce à la caméra thermique, l'origine a été trouvée en 30 minutes. Excellent rapport qualité-prix.",
  },
  {
    id: -3,
    clientName: "Pierre & Anne L.",
    locality: "Nyon",
    rating: 5,
    quote:
      "Très satisfaits. Avant de faire de gros travaux, le diagnostic nous a évité de démolir la salle de bain entière. La fuite venait d'un joint et non des canalisations.",
  },
];

export async function TestimonialsSection() {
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
    .limit(3);

  const items = dbRows.length > 0 ? dbRows : FALLBACK;

  return (
    <section className="bg-secondary/30 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">
            Témoignages
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Ce que disent nos clients
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {items.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col rounded-[--radius] border border-border bg-background p-6"
            >
              {/* Stars */}
              <div className="mb-3 flex gap-0.5">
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

              <p className="flex-1 text-sm leading-relaxed text-foreground">
                &ldquo;{item.quote}&rdquo;
              </p>

              <footer className="mt-4 border-t border-border/60 pt-4">
                <cite className="not-italic">
                  <span className="text-sm font-medium text-foreground">
                    {item.clientName}
                  </span>
                  {item.locality && (
                    <span className="ml-1 text-xs text-muted-foreground">
                      — {item.locality}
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
