import type { Metadata } from "next";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { siteSettings } from "@/lib/db/schema";
import { SettingsClientForm } from "./settings-form";

export const metadata: Metadata = { title: "Réglages — Admin" };

export default async function SettingsPage() {
  await verifySession();

  const [settings] = await db.select().from(siteSettings).limit(1);

  return (
    <div className="p-6 lg:p-8">
      <h1 className="mb-6 text-xl font-semibold tracking-tight text-foreground">
        Réglages du site
      </h1>
      <SettingsClientForm defaults={settings ?? null} />
    </div>
  );
}
