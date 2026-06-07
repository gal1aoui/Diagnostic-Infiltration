"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { FaqFormState } from "@/app/admin/(protected)/faq/actions";

const inputClass =
  "w-full rounded-[--radius] border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50";
const labelClass = "block text-sm font-medium text-foreground mb-1.5";

type FaqDefaults = {
  id?: number;
  question?: string;
  answer?: string;
  serviceId?: number | null;
  sortOrder?: number;
};

type ServiceOption = { id: number; title: string };

type Props = {
  action: (state: FaqFormState, formData: FormData) => Promise<FaqFormState>;
  defaults?: FaqDefaults;
  heading: string;
  serviceOptions: ServiceOption[];
};

export function FaqForm({ action, defaults, heading, serviceOptions }: Props) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6 flex items-center gap-2 text-sm">
        <Link
          href="/admin/faq"
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          FAQ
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
          <label htmlFor="question" className={labelClass}>
            Question <span className="text-destructive">*</span>
          </label>
          <input
            id="question"
            name="question"
            type="text"
            required
            defaultValue={defaults?.question ?? ""}
            className={inputClass}
            placeholder="Combien coûte un diagnostic d'infiltration ?"
          />
          {state?.errors?.question && (
            <p className="mt-1 text-xs text-destructive">
              {state.errors.question[0]}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="answer" className={labelClass}>
            Réponse <span className="text-destructive">*</span>
          </label>
          <textarea
            id="answer"
            name="answer"
            rows={5}
            required
            defaultValue={defaults?.answer ?? ""}
            className={`${inputClass} resize-y`}
          />
          {state?.errors?.answer && (
            <p className="mt-1 text-xs text-destructive">
              {state.errors.answer[0]}
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="serviceId" className={labelClass}>
              Service associé{" "}
              <span className="text-muted-foreground text-xs font-normal">
                (optionnel)
              </span>
            </label>
            <select
              id="serviceId"
              name="serviceId"
              defaultValue={defaults?.serviceId ?? ""}
              className={inputClass}
            >
              <option value="">— FAQ globale —</option>
              {serviceOptions.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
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

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={pending}
            className="rounded-[--radius] bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
          >
            {pending ? "Enregistrement…" : "Enregistrer"}
          </button>
          <Link
            href="/admin/faq"
            className="rounded-[--radius] border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Annuler
          </Link>
        </div>
      </form>
    </div>
  );
}
