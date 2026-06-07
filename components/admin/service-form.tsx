"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { ServiceFormState } from "@/app/admin/(protected)/services/actions";

const inputClass =
  "w-full rounded-[--radius] border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50";
const labelClass = "block text-sm font-medium text-foreground mb-1.5";

type ServiceDefaults = {
  id?: number;
  title?: string;
  slug?: string;
  summary?: string | null;
  bodyMarkdown?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  sortOrder?: number;
};

type Props = {
  action: (
    state: ServiceFormState,
    formData: FormData,
  ) => Promise<ServiceFormState>;
  defaults?: ServiceDefaults;
  heading: string;
};

export function ServiceForm({ action, defaults, heading }: Props) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6 flex items-center gap-2 text-sm">
        <Link
          href="/admin/services"
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          Services
        </Link>
        <span className="text-muted-foreground/40">/</span>
        <h1 className="font-semibold text-foreground">{heading}</h1>
      </div>

      <form action={formAction} className="max-w-2xl space-y-5">
        {defaults?.id && <input type="hidden" name="id" value={defaults.id} />}

        {/* Global error */}
        {state?.message && (
          <div className="rounded-[--radius] bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {state.message}
          </div>
        )}

        {/* Title */}
        <div>
          <label htmlFor="title" className={labelClass}>
            Titre <span className="text-destructive">*</span>
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            defaultValue={defaults?.title ?? ""}
            className={inputClass}
            placeholder="Diagnostic d'infiltration"
          />
          {state?.errors?.title && (
            <p className="mt-1 text-xs text-destructive">
              {state.errors.title[0]}
            </p>
          )}
        </div>

        {/* Slug */}
        <div>
          <label htmlFor="slug" className={labelClass}>
            Slug <span className="text-destructive">*</span>
          </label>
          <input
            id="slug"
            name="slug"
            type="text"
            required
            defaultValue={defaults?.slug ?? ""}
            className={inputClass}
            placeholder="diagnostic-infiltration"
          />
          <p className="mt-1 text-xs text-muted-foreground">
            URL : /services/<strong>{defaults?.slug || "slug"}</strong> —
            lettres minuscules, chiffres et tirets.
          </p>
          {state?.errors?.slug && (
            <p className="mt-1 text-xs text-destructive">
              {state.errors.slug[0]}
            </p>
          )}
        </div>

        {/* Summary */}
        <div>
          <label htmlFor="summary" className={labelClass}>
            Résumé{" "}
            <span className="text-muted-foreground text-xs font-normal">
              (max 400 car.)
            </span>
          </label>
          <textarea
            id="summary"
            name="summary"
            rows={3}
            defaultValue={defaults?.summary ?? ""}
            className={`${inputClass} resize-y`}
            placeholder="Courte description du service affichée sur les vignettes…"
          />
          {state?.errors?.summary && (
            <p className="mt-1 text-xs text-destructive">
              {state.errors.summary[0]}
            </p>
          )}
        </div>

        {/* Body */}
        <div>
          <label htmlFor="bodyMarkdown" className={labelClass}>
            Contenu{" "}
            <span className="text-muted-foreground text-xs font-normal">
              (Markdown)
            </span>
          </label>
          <textarea
            id="bodyMarkdown"
            name="bodyMarkdown"
            rows={12}
            defaultValue={defaults?.bodyMarkdown ?? ""}
            className={`${inputClass} resize-y font-mono text-xs`}
            placeholder="## Titre de section&#10;&#10;Description complète du service…"
          />
        </div>

        {/* SEO */}
        <fieldset className="rounded-[--radius] border border-border p-4">
          <legend className="px-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            SEO
          </legend>
          <div className="space-y-4 pt-2">
            <div>
              <label htmlFor="seoTitle" className={labelClass}>
                Balise title{" "}
                <span className="text-muted-foreground text-xs font-normal">
                  (max 70 car.)
                </span>
              </label>
              <input
                id="seoTitle"
                name="seoTitle"
                type="text"
                defaultValue={defaults?.seoTitle ?? ""}
                className={inputClass}
                placeholder="Diagnostic d'infiltration Genève — Expert certifié"
              />
              {state?.errors?.seoTitle && (
                <p className="mt-1 text-xs text-destructive">
                  {state.errors.seoTitle[0]}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="seoDescription" className={labelClass}>
                Meta description{" "}
                <span className="text-muted-foreground text-xs font-normal">
                  (max 160 car.)
                </span>
              </label>
              <textarea
                id="seoDescription"
                name="seoDescription"
                rows={2}
                defaultValue={defaults?.seoDescription ?? ""}
                className={`${inputClass} resize-none`}
                placeholder="Détectez les infiltrations sans démolition. Rapport sous 48h."
              />
              {state?.errors?.seoDescription && (
                <p className="mt-1 text-xs text-destructive">
                  {state.errors.seoDescription[0]}
                </p>
              )}
            </div>
          </div>
        </fieldset>

        {/* Sort order */}
        <div className="max-w-[140px]">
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

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={pending}
            className="rounded-[--radius] bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
          >
            {pending ? "Enregistrement…" : "Enregistrer"}
          </button>
          <Link
            href="/admin/services"
            className="rounded-[--radius] border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Annuler
          </Link>
        </div>
      </form>
    </div>
  );
}
