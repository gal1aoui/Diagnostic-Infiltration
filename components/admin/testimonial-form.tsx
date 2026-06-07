"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { TestimonialFormState } from "@/app/admin/(protected)/testimonials/actions";

const inputClass =
  "w-full rounded-[--radius] border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50";
const labelClass = "block text-sm font-medium text-foreground mb-1.5";

type TestimonialDefaults = {
  id?: number;
  clientName?: string;
  locality?: string | null;
  rating?: number | null;
  quote?: string;
  sortOrder?: number;
};

type Props = {
  action: (
    state: TestimonialFormState,
    formData: FormData,
  ) => Promise<TestimonialFormState>;
  defaults?: TestimonialDefaults;
  heading: string;
};

export function TestimonialForm({ action, defaults, heading }: Props) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6 flex items-center gap-2 text-sm">
        <Link
          href="/admin/testimonials"
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          Témoignages
        </Link>
        <span className="text-muted-foreground/40">/</span>
        <h1 className="font-semibold text-foreground">{heading}</h1>
      </div>

      <form action={formAction} className="max-w-2xl space-y-5">
        {defaults?.id && <input type="hidden" name="id" value={defaults.id} />}

        {state?.message && (
          <div className="rounded-[--radius] bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {state.message}
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="clientName" className={labelClass}>
              Nom du client <span className="text-destructive">*</span>
            </label>
            <input
              id="clientName"
              name="clientName"
              type="text"
              required
              defaultValue={defaults?.clientName ?? ""}
              className={inputClass}
              placeholder="Jean-Pierre M."
            />
            {state?.errors?.clientName && (
              <p className="mt-1 text-xs text-destructive">
                {state.errors.clientName[0]}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="locality" className={labelClass}>
              Localité
            </label>
            <input
              id="locality"
              name="locality"
              type="text"
              defaultValue={defaults?.locality ?? ""}
              className={inputClass}
              placeholder="Genève"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="rating" className={labelClass}>
              Note{" "}
              <span className="text-muted-foreground text-xs font-normal">
                (1–5)
              </span>
            </label>
            <select
              id="rating"
              name="rating"
              defaultValue={defaults?.rating ?? 5}
              className={inputClass}
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {"★".repeat(n)}
                  {"☆".repeat(5 - n)} ({n}/5)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sortOrder" className={labelClass}>
              Ordre d&apos;affichage
            </label>
            <input
              id="sortOrder"
              name="sortOrder"
              type="number"
              min={0}
              defaultValue={defaults?.sortOrder ?? 0}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="quote" className={labelClass}>
            Témoignage <span className="text-destructive">*</span>
          </label>
          <textarea
            id="quote"
            name="quote"
            rows={5}
            required
            defaultValue={defaults?.quote ?? ""}
            className={`${inputClass} resize-y`}
            placeholder="Excellent service, intervention rapide et professionnelle…"
          />
          {state?.errors?.quote && (
            <p className="mt-1 text-xs text-destructive">
              {state.errors.quote[0]}
            </p>
          )}
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={pending}
            className="rounded-[--radius] bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
          >
            {pending ? "Enregistrement…" : "Enregistrer"}
          </button>
          <Link
            href="/admin/testimonials"
            className="rounded-[--radius] border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Annuler
          </Link>
        </div>
      </form>
    </div>
  );
}
