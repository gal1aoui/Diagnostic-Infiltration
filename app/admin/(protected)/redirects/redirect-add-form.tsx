"use client";

import { useActionState } from "react";
import { createRedirectAction } from "./actions";

const inputClass =
  "w-full rounded-[--radius] border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50";

export function RedirectAddForm() {
  const [state, formAction, pending] = useActionState(
    createRedirectAction,
    undefined,
  );

  return (
    <form action={formAction} className="space-y-3">
      {state?.message && (
        <div className="rounded-[--radius] bg-destructive/10 px-3 py-2 text-xs text-destructive">
          {state.message}
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto_auto]">
        <div>
          <label
            htmlFor="fromPath"
            className="mb-1 block text-xs font-medium text-muted-foreground"
          >
            Source <span className="text-destructive">*</span>
          </label>
          <input
            id="fromPath"
            name="fromPath"
            type="text"
            required
            className={inputClass}
            placeholder="/ancienne-url"
          />
          {state?.errors?.fromPath && (
            <p className="mt-1 text-xs text-destructive">
              {state.errors.fromPath[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="toPath"
            className="mb-1 block text-xs font-medium text-muted-foreground"
          >
            Destination <span className="text-destructive">*</span>
          </label>
          <input
            id="toPath"
            name="toPath"
            type="text"
            required
            className={inputClass}
            placeholder="/nouvelle-url"
          />
          {state?.errors?.toPath && (
            <p className="mt-1 text-xs text-destructive">
              {state.errors.toPath[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="statusCode"
            className="mb-1 block text-xs font-medium text-muted-foreground"
          >
            Code
          </label>
          <select
            id="statusCode"
            name="statusCode"
            defaultValue="301"
            className={inputClass}
          >
            <option value="301">301</option>
            <option value="302">302</option>
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-[--radius] bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
          >
            {pending ? "…" : "Ajouter"}
          </button>
        </div>
      </div>
    </form>
  );
}
