import "server-only";
import { eq } from "drizzle-orm";
import { connection } from "next/server";
import { cache } from "react";
import { db } from "@/lib/db";
import { siteSettings } from "@/lib/db/schema";

export type PublicSiteSettings = {
  businessName: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  whatsappHref: string;
  email: string;
  address: string;
  schemaLatitude?: string;
  schemaLongitude?: string;
};

const FALLBACK_SETTINGS: PublicSiteSettings = {
  businessName: "Diagnostic Infiltration",
  phone: "+41 22 000 00 00",
  phoneHref: "tel:+41220000000",
  whatsapp: "+41 22 000 00 00",
  whatsappHref: "https://wa.me/41220000000",
  email: "contact@diagnostic-infiltration.ch",
  address: "Genève, Suisse",
  schemaLatitude: "46.2044",
  schemaLongitude: "6.1432",
};

function digits(value: string) {
  return value.replace(/[^0-9]/g, "");
}

function telHref(value: string) {
  return `tel:${value.replace(/\s/g, "")}`;
}

function whatsappHref(value: string) {
  return `https://wa.me/${digits(value)}`;
}

export const getSiteSettings = cache(async (): Promise<PublicSiteSettings> => {
  await connection();

  try {
    const [row] = await db
      .select()
      .from(siteSettings)
      .where(eq(siteSettings.siteKey, "default"))
      .limit(1);

    const phone = row?.phone?.trim() || FALLBACK_SETTINGS.phone;
    const whatsapp = row?.whatsapp?.trim() || phone;

    return {
      businessName: row?.businessName?.trim() || FALLBACK_SETTINGS.businessName,
      phone,
      phoneHref: telHref(phone),
      whatsapp,
      whatsappHref: whatsappHref(whatsapp),
      email: row?.email?.trim() || FALLBACK_SETTINGS.email,
      address: row?.address?.trim() || FALLBACK_SETTINGS.address,
      schemaLatitude:
        row?.schemaLatitude?.trim() || FALLBACK_SETTINGS.schemaLatitude,
      schemaLongitude:
        row?.schemaLongitude?.trim() || FALLBACK_SETTINGS.schemaLongitude,
    };
  } catch {
    return FALLBACK_SETTINGS;
  }
});
