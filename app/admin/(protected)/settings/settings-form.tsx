"use client";

import { useActionState } from "react";
import type { SiteSettings } from "@/lib/db/schema";
import { updateSettingsAction } from "./actions";

const inputClass =
  "w-full rounded-[--radius] border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50";
const labelClass = "block text-sm font-medium text-foreground mb-1.5";

type Props = { defaults: SiteSettings | null };

export function SettingsClientForm({ defaults }: Props) {
  const [state, formAction, pending] = useActionState(
    updateSettingsAction,
    undefined,
  );

  return (
    <form action={formAction} className="max-w-2xl space-y-6">
      {state?.message && (
        <div
          className={`rounded-[--radius] px-4 py-3 text-sm ${
            state.ok
              ? "bg-green-50 text-green-700"
              : "bg-destructive/10 text-destructive"
          }`}
        >
          {state.message}
        </div>
      )}

      <fieldset className="space-y-4">
        <legend className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Identité
        </legend>

        <div>
          <label htmlFor="businessName" className={labelClass}>
            Nom de l&apos;entreprise
          </label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            defaultValue={defaults?.businessName ?? ""}
            className={inputClass}
            placeholder="Diagnostic Infiltration Sàrl"
          />
        </div>

        <div>
          <label htmlFor="address" className={labelClass}>
            Adresse
          </label>
          <input
            id="address"
            name="address"
            type="text"
            defaultValue={defaults?.address ?? ""}
            className={inputClass}
            placeholder="Rue de Rive 1, 1204 Genève"
          />
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Contact
        </legend>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="phone" className={labelClass}>
              Téléphone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              defaultValue={defaults?.phone ?? ""}
              className={inputClass}
              placeholder="+41 22 000 00 00"
            />
          </div>

          <div>
            <label htmlFor="whatsapp" className={labelClass}>
              WhatsApp
            </label>
            <input
              id="whatsapp"
              name="whatsapp"
              type="tel"
              defaultValue={defaults?.whatsapp ?? ""}
              className={inputClass}
              placeholder="+41220000000"
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            defaultValue={defaults?.email ?? ""}
            className={inputClass}
            placeholder="contact@diagnostic-infiltration.ch"
          />
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Analytics & SEO technique
        </legend>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="gaId" className={labelClass}>
              Google Analytics ID
            </label>
            <input
              id="gaId"
              name="gaId"
              type="text"
              defaultValue={defaults?.gaId ?? ""}
              className={inputClass}
              placeholder="G-XXXXXXXXXX"
            />
          </div>

          <div>
            <label htmlFor="gscVerification" className={labelClass}>
              GSC Verification
            </label>
            <input
              id="gscVerification"
              name="gscVerification"
              type="text"
              defaultValue={defaults?.gscVerification ?? ""}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="schemaLatitude" className={labelClass}>
              Latitude (Schema.org)
            </label>
            <input
              id="schemaLatitude"
              name="schemaLatitude"
              type="text"
              defaultValue={defaults?.schemaLatitude ?? ""}
              className={inputClass}
              placeholder="46.2044"
            />
          </div>

          <div>
            <label htmlFor="schemaLongitude" className={labelClass}>
              Longitude (Schema.org)
            </label>
            <input
              id="schemaLongitude"
              name="schemaLongitude"
              type="text"
              defaultValue={defaults?.schemaLongitude ?? ""}
              className={inputClass}
              placeholder="6.1432"
            />
          </div>
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={pending}
        className="rounded-[--radius] bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
      >
        {pending ? "Enregistrement…" : "Enregistrer"}
      </button>
    </form>
  );
}
