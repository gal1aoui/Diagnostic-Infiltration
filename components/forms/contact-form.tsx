'use client'

import { useState } from 'react'
import { useForm } from '@tanstack/react-form'
import { useMutation } from '@tanstack/react-query'
import { usePathname, useSearchParams } from 'next/navigation'
import { CheckCircle, WarningCircle } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

type SelectOption = { value: string; label: string }

type ContactFormProps = {
  services: SelectOption[]
  areas: SelectOption[]
}

type LeadPayload = {
  fullName: string
  email: string
  phone: string
  serviceSlug: string
  areaSlug: string
  message: string
  preferredContactMethod: string
  sourcePage?: string
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
}

function FieldError({ errors }: { errors: string[] }) {
  if (!errors.length) return null
  return (
    <p className="mt-1 text-xs text-destructive">{errors[0]}</p>
  )
}

const inputClass =
  'w-full rounded-[--radius] border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50'

const labelClass = 'block text-sm font-medium text-foreground mb-1.5'

export function ContactForm({ services, areas }: ContactFormProps) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [submitted, setSubmitted] = useState(false)

  const mutation = useMutation({
    mutationFn: async (payload: LeadPayload) => {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error ?? 'Erreur serveur')
      }
      return res.json()
    },
    onSuccess: () => setSubmitted(true),
  })

  const form = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      serviceSlug: '',
      areaSlug: '',
      message: '',
      preferredContactMethod: 'phone',
    },
    onSubmit: async ({ value }) => {
      await mutation.mutateAsync({
        ...value,
        sourcePage: pathname,
        utmSource: searchParams.get('utm_source') ?? undefined,
        utmMedium: searchParams.get('utm_medium') ?? undefined,
        utmCampaign: searchParams.get('utm_campaign') ?? undefined,
      })
    },
  })

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-[--radius] border border-border bg-background px-6 py-12 text-center">
        <CheckCircle size={40} weight="fill" className="text-accent" />
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            Demande envoyée !
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Nous vous répondons dans les 24h. En cas d&apos;urgence, appelez-nous
            directement.
          </p>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}
      className="space-y-4"
    >
      {/* Name */}
      <form.Field
        name="fullName"
        validators={{
          onBlur: ({ value }) =>
            !value.trim() ? 'Nom et prénom requis.' : undefined,
        }}
      >
        {(field) => (
          <div>
            <label htmlFor="fullName" className={labelClass}>
              Nom et prénom <span className="text-destructive">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              placeholder="Jean Dupont"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              className={cn(inputClass, field.state.meta.errors.length && 'border-destructive')}
            />
            <FieldError errors={field.state.meta.errors as string[]} />
          </div>
        )}
      </form.Field>

      {/* Email + Phone */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <form.Field
          name="email"
          validators={{
            onBlur: ({ value }) => {
              if (!value.trim()) return 'Email requis.'
              if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
                return 'Email invalide.'
            },
          }}
        >
          {(field) => (
            <div>
              <label htmlFor="email" className={labelClass}>
                Email <span className="text-destructive">*</span>
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="vous@exemple.ch"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
                className={cn(inputClass, field.state.meta.errors.length && 'border-destructive')}
              />
              <FieldError errors={field.state.meta.errors as string[]} />
            </div>
          )}
        </form.Field>

        <form.Field
          name="phone"
          validators={{
            onBlur: ({ value }) =>
              !value.trim() ? 'Téléphone requis.' : undefined,
          }}
        >
          {(field) => (
            <div>
              <label htmlFor="phone" className={labelClass}>
                Téléphone <span className="text-destructive">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+41 79 000 00 00"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
                className={cn(inputClass, field.state.meta.errors.length && 'border-destructive')}
              />
              <FieldError errors={field.state.meta.errors as string[]} />
            </div>
          )}
        </form.Field>
      </div>

      {/* Service + Area */}
      {(services.length > 0 || areas.length > 0) && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {services.length > 0 && (
            <form.Field name="serviceSlug">
              {(field) => (
                <div>
                  <label htmlFor="serviceSlug" className={labelClass}>
                    Service concerné
                  </label>
                  <select
                    id="serviceSlug"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    className={inputClass}
                  >
                    <option value="">— Choisir —</option>
                    {services.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </form.Field>
          )}

          {areas.length > 0 && (
            <form.Field name="areaSlug">
              {(field) => (
                <div>
                  <label htmlFor="areaSlug" className={labelClass}>
                    Votre zone
                  </label>
                  <select
                    id="areaSlug"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    className={inputClass}
                  >
                    <option value="">— Choisir —</option>
                    {areas.map((a) => (
                      <option key={a.value} value={a.value}>
                        {a.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </form.Field>
          )}
        </div>
      )}

      {/* Preferred contact */}
      <form.Field name="preferredContactMethod">
        {(field) => (
          <fieldset>
            <legend className={labelClass}>Mode de contact préféré</legend>
            <div className="flex flex-wrap gap-4">
              {[
                { value: 'phone', label: 'Téléphone' },
                { value: 'email', label: 'Email' },
                { value: 'whatsapp', label: 'WhatsApp' },
              ].map((opt) => (
                <label key={opt.value} className="flex cursor-pointer items-center gap-2">
                  <input
                    type="radio"
                    name="preferredContactMethod"
                    value={opt.value}
                    checked={field.state.value === opt.value}
                    onChange={() => field.handleChange(opt.value)}
                    className="accent-primary"
                  />
                  <span className="text-sm text-foreground">{opt.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}
      </form.Field>

      {/* Message */}
      <form.Field name="message">
        {(field) => (
          <div>
            <label htmlFor="message" className={labelClass}>
              Description du problème
            </label>
            <textarea
              id="message"
              rows={4}
              placeholder="Décrivez l'infiltration observée, sa localisation, depuis combien de temps…"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              className={cn(inputClass, 'resize-y')}
            />
          </div>
        )}
      </form.Field>

      {/* Server error */}
      {mutation.isError && (
        <div className="flex items-center gap-2 rounded-[--radius] bg-destructive/10 px-3 py-2.5 text-sm text-destructive">
          <WarningCircle size={15} weight="fill" className="shrink-0" />
          {mutation.error instanceof Error
            ? mutation.error.message
            : 'Une erreur est survenue. Veuillez réessayer.'}
        </div>
      )}

      {/* Submit */}
      <form.Subscribe>
        {(state) => (
          <button
            type="submit"
            disabled={state.isSubmitting || mutation.isPending}
            className="w-full rounded-[--radius] bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
          >
            {state.isSubmitting || mutation.isPending
              ? 'Envoi en cours…'
              : 'Envoyer ma demande'}
          </button>
        )}
      </form.Subscribe>

      <p className="text-center text-xs text-muted-foreground">
        Vos données restent confidentielles et ne sont jamais revendues.
      </p>
    </form>
  )
}
