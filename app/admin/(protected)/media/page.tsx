import { desc } from "drizzle-orm";
import type { Metadata } from "next";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { mediaAssets } from "@/lib/db/schema";
import { MediaCard } from "./media-card";
import { MediaUploadForm } from "./media-upload-form";

export const metadata: Metadata = { title: "Médias — Admin" };

export default async function AdminMediaPage() {
  await verifySession();

  const assets = await db
    .select()
    .from(mediaAssets)
    .orderBy(desc(mediaAssets.createdAt));

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Médiathèque
        </h1>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {assets.length} fichier{assets.length !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="mb-8 max-w-lg rounded-[--radius] border border-border bg-background p-5">
        <h2 className="mb-4 text-sm font-semibold text-foreground">
          Ajouter un fichier
        </h2>
        <MediaUploadForm />
      </div>

      {assets.length === 0 ? (
        <p className="text-sm text-muted-foreground">Aucun fichier.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {assets.map((asset) => (
            <MediaCard
              key={asset.id}
              id={asset.id}
              storageKey={asset.storageKey}
              altText={asset.altText}
              mimeType={asset.mimeType}
              sizeBytes={asset.sizeBytes}
            />
          ))}
        </div>
      )}
    </div>
  );
}
