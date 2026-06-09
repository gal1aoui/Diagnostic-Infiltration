"use client";

import Image from "next/image";
import { deleteMediaAction } from "./actions";

function formatBytes(n: number | null) {
  if (!n) return "—";
  if (n < 1024) return `${n} B`;
  if (n < 1048576) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1048576).toFixed(1)} MB`;
}

interface Props {
  id: number;
  storageKey: string;
  altText: string;
  mimeType: string;
  sizeBytes: number | null;
}

export function MediaCard({
  id,
  storageKey,
  altText,
  mimeType,
  sizeBytes,
}: Props) {
  return (
    <div className="group relative overflow-hidden rounded-[--radius] border border-border bg-muted">
      {mimeType.startsWith("image/") ? (
        <div className="relative aspect-square w-full">
          <Image
            src={storageKey}
            alt={altText}
            fill
            unoptimized
            className="object-cover"
          />
        </div>
      ) : (
        <div className="flex aspect-square items-center justify-center text-xs text-muted-foreground">
          {mimeType}
        </div>
      )}

      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
        <p className="truncate text-xs text-white/80">
          {altText || storageKey.split("/").pop()}
        </p>
        <p className="text-xs text-white/60">{formatBytes(sizeBytes)}</p>
        <div className="mt-2 flex gap-2">
          <button
            type="button"
            onClick={() => navigator.clipboard.writeText(storageKey)}
            className="rounded bg-white/20 px-2 py-0.5 text-xs text-white hover:bg-white/30"
          >
            Copier URL
          </button>
          <form action={deleteMediaAction}>
            <input type="hidden" name="id" value={id} />
            <input type="hidden" name="storageKey" value={storageKey} />
            <button
              type="submit"
              className="rounded bg-red-500/70 px-2 py-0.5 text-xs text-white hover:bg-red-500"
              onClick={(e) => {
                if (!confirm("Supprimer ce fichier ?")) e.preventDefault();
              }}
            >
              Supprimer
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
