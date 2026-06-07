"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { PostFormState } from "@/app/admin/(protected)/blog/actions";

const inputClass =
  "w-full rounded-[--radius] border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50";
const labelClass = "block text-sm font-medium text-foreground mb-1.5";

type CategoryOption = { id: number; name: string };

type PostDefaults = {
  id?: number;
  title?: string;
  slug?: string;
  excerpt?: string | null;
  bodyMarkdown?: string | null;
  categoryId?: number | null;
  publishedAt?: Date | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
};

type Props = {
  action: (state: PostFormState, formData: FormData) => Promise<PostFormState>;
  defaults?: PostDefaults;
  heading: string;
  categories: CategoryOption[];
};

function toDateInput(d: Date | null | undefined) {
  if (!d) return "";
  return d.toISOString().slice(0, 10);
}

export function BlogPostForm({ action, defaults, heading, categories }: Props) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6 flex items-center gap-2 text-sm">
        <Link
          href="/admin/blog"
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          Blog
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
            placeholder="Comment détecter une infiltration d'eau ?"
          />
          {state?.errors?.title && (
            <p className="mt-1 text-xs text-destructive">
              {state.errors.title[0]}
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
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
              placeholder="detecter-infiltration-eau"
            />
            {state?.errors?.slug && (
              <p className="mt-1 text-xs text-destructive">
                {state.errors.slug[0]}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="categoryId" className={labelClass}>
              Catégorie
            </label>
            <select
              id="categoryId"
              name="categoryId"
              defaultValue={defaults?.categoryId ?? ""}
              className={inputClass}
            >
              <option value="">— Sans catégorie —</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="excerpt" className={labelClass}>
            Extrait{" "}
            <span className="text-muted-foreground text-xs font-normal">
              (max 500 car.)
            </span>
          </label>
          <textarea
            id="excerpt"
            name="excerpt"
            rows={3}
            defaultValue={defaults?.excerpt ?? ""}
            className={`${inputClass} resize-y`}
            placeholder="Courte description affichée dans la liste des articles…"
          />
          {state?.errors?.excerpt && (
            <p className="mt-1 text-xs text-destructive">
              {state.errors.excerpt[0]}
            </p>
          )}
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
            rows={16}
            defaultValue={defaults?.bodyMarkdown ?? ""}
            className={`${inputClass} resize-y font-mono text-xs`}
          />
        </div>

        <div>
          <label htmlFor="publishedAt" className={labelClass}>
            Date de publication
          </label>
          <input
            id="publishedAt"
            name="publishedAt"
            type="date"
            defaultValue={toDateInput(defaults?.publishedAt)}
            className={`${inputClass} max-w-[200px]`}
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
            href="/admin/blog"
            className="rounded-[--radius] border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Annuler
          </Link>
        </div>
      </form>
    </div>
  );
}
