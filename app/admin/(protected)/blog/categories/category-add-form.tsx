"use client";

import { useActionState } from "react";
import { createCategoryAction } from "../actions";

const inputClass =
  "w-full rounded-[--radius] border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50";

export function CategoryAddForm() {
  const [state, formAction, pending] = useActionState(
    createCategoryAction,
    undefined,
  );

  return (
    <form action={formAction} className="space-y-3">
      {state?.message && (
        <div className="rounded-[--radius] bg-destructive/10 px-3 py-2 text-xs text-destructive">
          {state.message}
        </div>
      )}

      <div>
        <label
          htmlFor="catName"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Nom <span className="text-destructive">*</span>
        </label>
        <input
          id="catName"
          name="name"
          type="text"
          required
          className={inputClass}
          placeholder="Conseils pratiques"
        />
        {state?.errors?.name && (
          <p className="mt-1 text-xs text-destructive">
            {state.errors.name[0]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="catSlug"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Slug <span className="text-destructive">*</span>
        </label>
        <input
          id="catSlug"
          name="slug"
          type="text"
          required
          className={inputClass}
          placeholder="conseils-pratiques"
        />
        {state?.errors?.slug && (
          <p className="mt-1 text-xs text-destructive">
            {state.errors.slug[0]}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded-[--radius] bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
      >
        {pending ? "Ajout…" : "Ajouter"}
      </button>
    </form>
  );
}
