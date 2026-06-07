"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { AreaFormState } from "@/app/admin/(protected)/zones/actions";

const inputClass =
  "w-full rounded-[--radius] border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50";
const labelClass = "block text-sm font-medium text-foreground mb-1.5";

type AreaDefaults = {
  id?: number;
  name?: string;
  slug?: string;
  canton?: string | null;
  summary?: string | null;
  bodyMarkdown?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
};

type Props = {
  action: (state: AreaFormState, formData: FormData) => Promise<AreaFormState>;
  defaults?: AreaDefaults;
  heading: string;
};

export function AreaForm({ action, defaults, heading }: Props) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6 flex items-center gap-2 text-sm">
        <Link
          href="/admin/zones"
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          Zones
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
            <label htmlFor="name" className={labelClass}>
              Nom <span className="text-destructive">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              defaultValue={defaults?.name ?? ""}
              className={inputClass}
              placeholder="Genève"
            />
            {state?.errors?.name && (
              <p className="mt-1 text-xs text-destructive">
                {state.errors.name[0]}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="canton" className={labelClass}>
              Canton
            </label>
            <input
              id="canton"
              name="canton"
              type="text"
              defaultValue={defaults?.canton ?? ""}
              className={inputClass}
              placeholder="GE"
            />
          </div>
        </div>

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
            placeholder="geneve"
          />
          <p className="mt-1 text-xs text-muted-foreground">
            URL : /zones/<strong>{defaults?.slug || "slug"}</strong>
          </p>
          {state?.errors?.slug && (
            <p className="mt-1 text-xs text-destructive">
              {state.errors.slug[0]}
            </p>
          )}
        </div>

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
            placeholder="Expert en diagnostic d'infiltration à Genève…"
          />
        </div>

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
            rows={10}
            defaultValue={defaults?.bodyMarkdown ?? ""}
            className={`${inputClass} resize-y font-mono text-xs`}
          />
        </div>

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
              />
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
              />
            </div>
          </div>
        </fieldset>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={pending}
            className="rounded-[--radius] bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
          >
            {pending ? "Enregistrement…" : "Enregistrer"}
          </button>
          <Link
            href="/admin/zones"
            className="rounded-[--radius] border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Annuler
          </Link>
        </div>
      </form>
    </div>
  );
}
