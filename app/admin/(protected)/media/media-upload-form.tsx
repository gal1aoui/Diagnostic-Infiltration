"use client";

import { useRef, useState } from "react";

const inputClass =
  "w-full rounded-[--radius] border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50";

export function MediaUploadForm() {
  const [status, setStatus] = useState<"idle" | "uploading" | "done" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("uploading");
    setMessage("");

    const fd = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/admin/media/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Erreur lors de l'upload.");
      } else {
        setStatus("done");
        setMessage("Fichier ajouté.");
        formRef.current?.reset();
        // Reload to refresh gallery
        window.location.reload();
      }
    } catch {
      setStatus("error");
      setMessage("Erreur réseau. Réessayez.");
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-3">
      {status === "error" && (
        <div className="rounded-[--radius] bg-destructive/10 px-3 py-2 text-xs text-destructive">
          {message}
        </div>
      )}
      {status === "done" && (
        <div className="rounded-[--radius] bg-green-50 px-3 py-2 text-xs text-green-700">
          {message}
        </div>
      )}

      <div>
        <label
          htmlFor="mediaFile"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Fichier <span className="text-destructive">*</span>
        </label>
        <input
          id="mediaFile"
          name="file"
          type="file"
          required
          accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
          className="w-full cursor-pointer rounded-[--radius] border border-input bg-background px-3 py-2 text-sm text-foreground file:mr-3 file:rounded file:border-0 file:bg-primary/10 file:px-2 file:py-0.5 file:text-xs file:font-medium file:text-primary"
        />
        <p className="mt-1 text-xs text-muted-foreground">
          JPG, PNG, WebP, GIF, SVG — max 10 Mo
        </p>
      </div>

      <div>
        <label
          htmlFor="altText"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Texte alternatif
        </label>
        <input
          id="altText"
          name="altText"
          type="text"
          className={inputClass}
          placeholder="Description de l'image pour l'accessibilité"
        />
      </div>

      <button
        type="submit"
        disabled={status === "uploading"}
        className="rounded-[--radius] bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
      >
        {status === "uploading" ? "Upload en cours…" : "Téléverser"}
      </button>
    </form>
  );
}
