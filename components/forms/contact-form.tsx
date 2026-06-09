"use client";

import {
  CheckCircle,
  ImageSquare,
  UploadSimple,
  WarningCircle,
  X,
} from "@phosphor-icons/react";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type SelectOption = { value: string; label: string };

type ContactFormProps = {
  services: SelectOption[];
  areas: SelectOption[];
};

const MAX_PHOTOS = 6;
const MAX_PHOTO_SIZE = 8 * 1024 * 1024;
const ACCEPTED_PHOTO_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

function FieldError({ errors }: { errors: string[] }) {
  if (!errors.length) return null;
  return <p className="mt-1 text-xs text-destructive">{errors[0]}</p>;
}

const inputClass =
  "w-full rounded-[--radius] border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50";

const labelClass = "mb-1.5 block text-sm font-medium text-foreground";

function errorMessage(error: unknown) {
  if (!(error instanceof Error)) return "Une erreur est survenue.";

  const map: Record<string, string> = {
    TOO_MANY_FILES: "Vous pouvez joindre jusqu'à 6 photos.",
    INVALID_FILE_TYPE: "Formats acceptés : JPG, PNG ou WebP.",
    FILE_TOO_LARGE: "Une photo dépasse 8 Mo.",
    VALIDATION_ERROR: "Vérifiez les champs obligatoires.",
  };

  return map[error.message] ?? error.message;
}

export function ContactForm({ services, areas }: ContactFormProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [photos, setPhotos] = useState<File[]>([]);
  const [photoError, setPhotoError] = useState("");
  const [previews, setPreviews] = useState<string[]>([]);

  useEffect(() => {
    const urls = photos.map((photo) => URL.createObjectURL(photo));
    setPreviews(urls);
    return () => {
      for (const url of urls) URL.revokeObjectURL(url);
    };
  }, [photos]);

  const mutation = useMutation({
    mutationFn: async (payload: FormData) => {
      const res = await fetch("/api/leads", {
        method: "POST",
        body: payload,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error ?? "Erreur serveur");
      }
      return data;
    },
    onSuccess: () => setSubmitted(true),
  });

  const form = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      serviceSlug: "diagnostic-infiltration",
      areaSlug: "",
      message: "",
      preferredContactMethod: "phone",
    },
    onSubmit: async ({ value }) => {
      const payload = new FormData();
      for (const [key, fieldValue] of Object.entries(value)) {
        payload.append(key, fieldValue);
      }
      payload.append("sourcePage", pathname);
      payload.append("utmSource", searchParams.get("utm_source") ?? "");
      payload.append("utmMedium", searchParams.get("utm_medium") ?? "");
      payload.append("utmCampaign", searchParams.get("utm_campaign") ?? "");
      for (const photo of photos) payload.append("photos", photo);

      await mutation.mutateAsync(payload);
    },
  });

  function addPhotos(files: FileList | null) {
    if (!files) return;

    const next = [...photos];
    setPhotoError("");

    for (const file of Array.from(files)) {
      if (next.length >= MAX_PHOTOS) {
        setPhotoError("Vous pouvez joindre jusqu'à 6 photos.");
        break;
      }

      if (!ACCEPTED_PHOTO_TYPES.has(file.type)) {
        setPhotoError("Formats acceptés : JPG, PNG ou WebP.");
        continue;
      }

      if (file.size > MAX_PHOTO_SIZE) {
        setPhotoError("Une photo dépasse 8 Mo.");
        continue;
      }

      next.push(file);
    }

    setPhotos(next);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-[--radius] border border-border bg-background px-6 py-12 text-center">
        <CheckCircle size={42} weight="fill" className="text-accent" />
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            Demande d'analyse envoyée
          </h3>
          <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
            Nous revenons vers vous rapidement pour clarifier le problème, les
            photos transmises et les prochaines décisions possibles.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        form.handleSubmit();
      }}
      className="space-y-5"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <form.Field
          name="fullName"
          validators={{
            onBlur: ({ value }) =>
              !value.trim() ? "Nom et prénom requis." : undefined,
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
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                className={cn(
                  inputClass,
                  field.state.meta.errors.length && "border-destructive",
                )}
              />
              <FieldError errors={field.state.meta.errors as string[]} />
            </div>
          )}
        </form.Field>

        <form.Field
          name="phone"
          validators={{
            onBlur: ({ value }) =>
              !value.trim() ? "Téléphone requis." : undefined,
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
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                className={cn(
                  inputClass,
                  field.state.meta.errors.length && "border-destructive",
                )}
              />
              <FieldError errors={field.state.meta.errors as string[]} />
            </div>
          )}
        </form.Field>
      </div>

      <form.Field
        name="email"
        validators={{
          onBlur: ({ value }) => {
            if (!value.trim()) return "Email requis.";
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
              return "Email invalide.";
            }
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
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
              className={cn(
                inputClass,
                field.state.meta.errors.length && "border-destructive",
              )}
            />
            <FieldError errors={field.state.meta.errors as string[]} />
          </div>
        )}
      </form.Field>

      {(services.length > 0 || areas.length > 0) && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {services.length > 0 && (
            <form.Field name="serviceSlug">
              {(field) => (
                <div>
                  <label htmlFor="serviceSlug" className={labelClass}>
                    Analyse souhaitée
                  </label>
                  <select
                    id="serviceSlug"
                    value={field.state.value}
                    onChange={(event) => field.handleChange(event.target.value)}
                    className={inputClass}
                  >
                    {services.map((service) => (
                      <option key={service.value} value={service.value}>
                        {service.label}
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
                    Commune / zone
                  </label>
                  <select
                    id="areaSlug"
                    value={field.state.value}
                    onChange={(event) => field.handleChange(event.target.value)}
                    className={inputClass}
                  >
                    <option value="">Choisir</option>
                    {areas.map((area) => (
                      <option key={area.value} value={area.value}>
                        {area.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </form.Field>
          )}
        </div>
      )}

      <form.Field name="preferredContactMethod">
        {(field) => (
          <fieldset>
            <legend className={labelClass}>Contact préféré</legend>
            <div className="grid grid-cols-3 overflow-hidden rounded-[--radius] border border-border">
              {[
                { value: "phone", label: "Appel" },
                { value: "email", label: "Email" },
                { value: "whatsapp", label: "WhatsApp" },
              ].map((option) => (
                <label
                  key={option.value}
                  className={cn(
                    "cursor-pointer border-r border-border px-3 py-2 text-center text-sm last:border-r-0",
                    field.state.value === option.value
                      ? "bg-primary text-primary-foreground"
                      : "bg-background text-muted-foreground hover:bg-muted",
                  )}
                >
                  <input
                    type="radio"
                    name="preferredContactMethod"
                    value={option.value}
                    checked={field.state.value === option.value}
                    onChange={() => field.handleChange(option.value)}
                    className="sr-only"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </fieldset>
        )}
      </form.Field>

      <form.Field name="message">
        {(field) => (
          <div>
            <label htmlFor="message" className={labelClass}>
              Description du problème
            </label>
            <textarea
              id="message"
              rows={5}
              placeholder="Où l'eau apparaît-elle ? Depuis quand ? Avez-vous déjà reçu un devis ?"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
              className={cn(inputClass, "resize-y")}
            />
          </div>
        )}
      </form.Field>

      <div id="photos">
        <label htmlFor="photosInput" className={labelClass}>
          Photos du problème
        </label>
        <label
          htmlFor="photosInput"
          className="flex cursor-pointer flex-col items-center justify-center rounded-[--radius] border border-dashed border-border bg-secondary/30 px-4 py-6 text-center transition-colors hover:border-primary/50 hover:bg-primary/5"
        >
          <UploadSimple size={24} weight="duotone" className="text-primary" />
          <span className="mt-2 text-sm font-medium text-foreground">
            Joindre des photos
          </span>
          <span className="mt-1 text-xs text-muted-foreground">
            JPG, PNG ou WebP, 8 Mo par image, 6 images maximum
          </span>
        </label>
        <input
          id="photosInput"
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={(event) => {
            addPhotos(event.target.files);
            event.target.value = "";
          }}
        />

        {photoError && (
          <p className="mt-2 text-xs text-destructive">{photoError}</p>
        )}

        {photos.length > 0 && (
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {photos.map((photo, index) => (
              <div
                key={`${photo.name}-${index}`}
                className="group relative overflow-hidden rounded-[--radius] border border-border bg-muted"
              >
                {previews[index] ? (
                  <Image
                    src={previews[index]}
                    alt={photo.name}
                    width={320}
                    height={240}
                    unoptimized
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center">
                    <ImageSquare size={22} className="text-muted-foreground" />
                  </div>
                )}
                <button
                  type="button"
                  aria-label={`Retirer ${photo.name}`}
                  className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm transition-colors hover:bg-background"
                  onClick={() =>
                    setPhotos((current) =>
                      current.filter(
                        (_, currentIndex) => currentIndex !== index,
                      ),
                    )
                  }
                >
                  <X size={14} weight="bold" />
                </button>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                  <p className="truncate text-xs text-white/90">{photo.name}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {mutation.isError && (
        <div className="flex items-center gap-2 rounded-[--radius] bg-destructive/10 px-3 py-2.5 text-sm text-destructive">
          <WarningCircle size={15} weight="fill" className="shrink-0" />
          {errorMessage(mutation.error)}
        </div>
      )}

      <form.Subscribe>
        {(state) => (
          <button
            type="submit"
            disabled={state.isSubmitting || mutation.isPending}
            className="w-full rounded-[--radius] bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
          >
            {state.isSubmitting || mutation.isPending
              ? "Envoi en cours..."
              : "Demander une analyse"}
          </button>
        )}
      </form.Subscribe>

      <p className="text-center text-xs leading-5 text-muted-foreground">
        Vos données et photos restent confidentielles. Elles servent uniquement
        à préparer l'analyse de votre infiltration.
      </p>
    </form>
  );
}
