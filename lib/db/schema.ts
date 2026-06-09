import { sql } from "drizzle-orm";
import {
  datetime,
  index,
  int,
  longtext,
  mysqlTable,
  text,
  tinyint,
  uniqueIndex,
  varchar,
} from "drizzle-orm/mysql-core";

// ─── Reusable column groups ──────────────────────────────────────────────────

const timestamps = {
  createdAt: datetime("created_at", { mode: "date" })
    .notNull()
    .default(sql`now(3)`),
  updatedAt: datetime("updated_at", { mode: "date" })
    .notNull()
    .default(sql`now(3)`)
    .$onUpdate(() => new Date()),
};

// ─── admins ──────────────────────────────────────────────────────────────────

export const admins = mysqlTable(
  "admins",
  {
    id: int("id").primaryKey().autoincrement(),
    email: varchar("email", { length: 254 }).notNull(),
    passwordHash: varchar("password_hash", { length: 255 }).notNull(),
    role: varchar("role", { length: 50 }).notNull().default("admin"),
    lastLoginAt: datetime("last_login_at", { mode: "date" }),
    ...timestamps,
  },
  (t) => [uniqueIndex("admins_email_uq").on(t.email)],
);

// ─── media_assets ─────────────────────────────────────────────────────────────

export const mediaAssets = mysqlTable(
  "media_assets",
  {
    id: int("id").primaryKey().autoincrement(),
    storageKey: varchar("storage_key", { length: 500 }).notNull(),
    altText: varchar("alt_text", { length: 300 }).notNull().default(""),
    mimeType: varchar("mime_type", { length: 100 }).notNull(),
    width: int("width"),
    height: int("height"),
    sizeBytes: int("size_bytes"),
    createdAt: datetime("created_at", { mode: "date" })
      .notNull()
      .default(sql`now(3)`),
  },
  (t) => [
    uniqueIndex("media_assets_storage_key_uq").on(t.storageKey),
    index("media_assets_created_at_idx").on(t.createdAt),
  ],
);

// ─── services ────────────────────────────────────────────────────────────────

export const services = mysqlTable(
  "services",
  {
    id: int("id").primaryKey().autoincrement(),
    locale: varchar("locale", { length: 10 }).notNull().default("fr-CH"),
    slug: varchar("slug", { length: 160 }).notNull(),
    title: varchar("title", { length: 200 }).notNull(),
    summary: text("summary"),
    bodyMarkdown: longtext("body_markdown"),
    seoTitle: varchar("seo_title", { length: 70 }),
    seoDescription: varchar("seo_description", { length: 160 }),
    heroMediaId: int("hero_media_id").references(() => mediaAssets.id, {
      onDelete: "set null",
    }),
    isPublished: tinyint("is_published").notNull().default(0),
    sortOrder: int("sort_order").notNull().default(0),
    ...timestamps,
  },
  (t) => [
    uniqueIndex("services_locale_slug_uq").on(t.locale, t.slug),
    index("services_published_sort_idx").on(t.isPublished, t.sortOrder),
  ],
);

// ─── areas ───────────────────────────────────────────────────────────────────

export const areas = mysqlTable(
  "areas",
  {
    id: int("id").primaryKey().autoincrement(),
    locale: varchar("locale", { length: 10 }).notNull().default("fr-CH"),
    slug: varchar("slug", { length: 160 }).notNull(),
    name: varchar("name", { length: 120 }).notNull(),
    canton: varchar("canton", { length: 50 }),
    summary: text("summary"),
    bodyMarkdown: longtext("body_markdown"),
    seoTitle: varchar("seo_title", { length: 70 }),
    seoDescription: varchar("seo_description", { length: 160 }),
    isPublished: tinyint("is_published").notNull().default(0),
    ...timestamps,
  },
  (t) => [
    uniqueIndex("areas_locale_slug_uq").on(t.locale, t.slug),
    index("areas_canton_published_idx").on(t.canton, t.isPublished),
  ],
);

// ─── service_area_pages ───────────────────────────────────────────────────────

export const serviceAreaPages = mysqlTable(
  "service_area_pages",
  {
    id: int("id").primaryKey().autoincrement(),
    locale: varchar("locale", { length: 10 }).notNull().default("fr-CH"),
    serviceId: int("service_id")
      .notNull()
      .references(() => services.id, { onDelete: "cascade" }),
    areaId: int("area_id")
      .notNull()
      .references(() => areas.id, { onDelete: "cascade" }),
    slug: varchar("slug", { length: 220 }).notNull(),
    h1: varchar("h1", { length: 200 }).notNull(),
    intro: text("intro"),
    bodyMarkdown: longtext("body_markdown"),
    seoTitle: varchar("seo_title", { length: 70 }),
    seoDescription: varchar("seo_description", { length: 160 }),
    isPublished: tinyint("is_published").notNull().default(0),
    ...timestamps,
  },
  (t) => [
    uniqueIndex("sap_locale_service_area_uq").on(
      t.locale,
      t.serviceId,
      t.areaId,
    ),
    uniqueIndex("sap_locale_slug_uq").on(t.locale, t.slug),
    index("sap_published_idx").on(t.isPublished),
  ],
);

// ─── pages (static: home, expertise, contact, legal…) ────────────────────────

export const pages = mysqlTable(
  "pages",
  {
    id: int("id").primaryKey().autoincrement(),
    locale: varchar("locale", { length: 10 }).notNull().default("fr-CH"),
    pageKey: varchar("page_key", { length: 80 }).notNull(),
    slug: varchar("slug", { length: 160 }).notNull(),
    title: varchar("title", { length: 200 }).notNull(),
    bodyMarkdown: longtext("body_markdown"),
    seoTitle: varchar("seo_title", { length: 70 }),
    seoDescription: varchar("seo_description", { length: 160 }),
    isPublished: tinyint("is_published").notNull().default(0),
    updatedAt: datetime("updated_at", { mode: "date" })
      .notNull()
      .default(sql`now(3)`)
      .$onUpdate(() => new Date()),
  },
  (t) => [
    uniqueIndex("pages_locale_page_key_uq").on(t.locale, t.pageKey),
    uniqueIndex("pages_locale_slug_uq").on(t.locale, t.slug),
  ],
);

// ─── blog_categories ──────────────────────────────────────────────────────────

export const blogCategories = mysqlTable(
  "blog_categories",
  {
    id: int("id").primaryKey().autoincrement(),
    locale: varchar("locale", { length: 10 }).notNull().default("fr-CH"),
    slug: varchar("slug", { length: 120 }).notNull(),
    name: varchar("name", { length: 120 }).notNull(),
  },
  (t) => [uniqueIndex("blog_categories_locale_slug_uq").on(t.locale, t.slug)],
);

// ─── blog_posts ───────────────────────────────────────────────────────────────

export const blogPosts = mysqlTable(
  "blog_posts",
  {
    id: int("id").primaryKey().autoincrement(),
    locale: varchar("locale", { length: 10 }).notNull().default("fr-CH"),
    categoryId: int("category_id").references(() => blogCategories.id, {
      onDelete: "set null",
    }),
    slug: varchar("slug", { length: 200 }).notNull(),
    title: varchar("title", { length: 200 }).notNull(),
    excerpt: text("excerpt"),
    bodyMarkdown: longtext("body_markdown"),
    seoTitle: varchar("seo_title", { length: 70 }),
    seoDescription: varchar("seo_description", { length: 160 }),
    heroMediaId: int("hero_media_id").references(() => mediaAssets.id, {
      onDelete: "set null",
    }),
    publishedAt: datetime("published_at", { mode: "date" }),
    isPublished: tinyint("is_published").notNull().default(0),
    ...timestamps,
  },
  (t) => [
    uniqueIndex("blog_posts_locale_slug_uq").on(t.locale, t.slug),
    index("blog_posts_published_date_idx").on(t.isPublished, t.publishedAt),
    index("blog_posts_category_published_idx").on(
      t.categoryId,
      t.isPublished,
      t.publishedAt,
    ),
  ],
);

// ─── faq_items ────────────────────────────────────────────────────────────────

export const faqItems = mysqlTable(
  "faq_items",
  {
    id: int("id").primaryKey().autoincrement(),
    serviceId: int("service_id").references(() => services.id, {
      onDelete: "cascade",
    }),
    serviceAreaPageId: int("service_area_page_id").references(
      () => serviceAreaPages.id,
      { onDelete: "cascade" },
    ),
    pageId: int("page_id").references(() => pages.id, { onDelete: "cascade" }),
    blogPostId: int("blog_post_id").references(() => blogPosts.id, {
      onDelete: "cascade",
    }),
    question: varchar("question", { length: 500 }).notNull(),
    answer: text("answer").notNull(),
    sortOrder: int("sort_order").notNull().default(0),
    isPublished: tinyint("is_published").notNull().default(1),
  },
  (t) => [
    index("faq_service_sort_idx").on(t.serviceId, t.sortOrder),
    index("faq_sap_sort_idx").on(t.serviceAreaPageId, t.sortOrder),
    index("faq_page_sort_idx").on(t.pageId, t.sortOrder),
    index("faq_blog_sort_idx").on(t.blogPostId, t.sortOrder),
  ],
);

// ─── testimonials ─────────────────────────────────────────────────────────────

export const testimonials = mysqlTable(
  "testimonials",
  {
    id: int("id").primaryKey().autoincrement(),
    serviceId: int("service_id").references(() => services.id, {
      onDelete: "set null",
    }),
    serviceAreaPageId: int("service_area_page_id").references(
      () => serviceAreaPages.id,
      { onDelete: "set null" },
    ),
    clientName: varchar("client_name", { length: 120 }).notNull(),
    locality: varchar("locality", { length: 100 }),
    rating: tinyint("rating"),
    quote: text("quote").notNull(),
    isPublished: tinyint("is_published").notNull().default(1),
    sortOrder: int("sort_order").notNull().default(0),
  },
  (t) => [
    index("testimonials_service_published_idx").on(t.serviceId, t.isPublished),
    index("testimonials_sap_published_idx").on(
      t.serviceAreaPageId,
      t.isPublished,
    ),
  ],
);

// ─── leads ───────────────────────────────────────────────────────────────────

export const leads = mysqlTable(
  "leads",
  {
    id: int("id").primaryKey().autoincrement(),
    fullName: varchar("full_name", { length: 120 }).notNull(),
    email: varchar("email", { length: 254 }).notNull(),
    phone: varchar("phone", { length: 30 }).notNull(),
    serviceSlug: varchar("service_slug", { length: 160 }),
    areaSlug: varchar("area_slug", { length: 160 }),
    message: text("message"),
    preferredContactMethod: varchar("preferred_contact_method", {
      length: 20,
    })
      .notNull()
      .default("phone"),
    status: varchar("status", { length: 30 }).notNull().default("new"),
    sourcePage: varchar("source_page", { length: 500 }),
    utmSource: varchar("utm_source", { length: 100 }),
    utmMedium: varchar("utm_medium", { length: 100 }),
    utmCampaign: varchar("utm_campaign", { length: 150 }),
    ...timestamps,
  },
  (t) => [
    index("leads_status_created_idx").on(t.status, t.createdAt),
    index("leads_service_area_created_idx").on(
      t.serviceSlug,
      t.areaSlug,
      t.createdAt,
    ),
    index("leads_email_idx").on(t.email),
    index("leads_phone_idx").on(t.phone),
  ],
);

// ─── lead_events ──────────────────────────────────────────────────────────────

export const leadAttachments = mysqlTable(
  "lead_attachments",
  {
    id: int("id").primaryKey().autoincrement(),
    leadId: int("lead_id")
      .notNull()
      .references(() => leads.id, { onDelete: "cascade" }),
    storageKey: varchar("storage_key", { length: 500 }).notNull(),
    originalFilename: varchar("original_filename", { length: 255 }).notNull(),
    mimeType: varchar("mime_type", { length: 100 }).notNull(),
    sizeBytes: int("size_bytes").notNull(),
    createdAt: datetime("created_at", { mode: "date" })
      .notNull()
      .default(sql`now(3)`),
  },
  (t) => [
    index("lead_attachments_lead_created_idx").on(t.leadId, t.createdAt),
    uniqueIndex("lead_attachments_storage_key_uq").on(t.storageKey),
  ],
);

export const leadEvents = mysqlTable(
  "lead_events",
  {
    id: int("id").primaryKey().autoincrement(),
    leadId: int("lead_id")
      .notNull()
      .references(() => leads.id, { onDelete: "cascade" }),
    eventType: varchar("event_type", { length: 60 }).notNull(),
    notes: text("notes"),
    actorAdminId: int("actor_admin_id").references(() => admins.id, {
      onDelete: "set null",
    }),
    createdAt: datetime("created_at", { mode: "date" })
      .notNull()
      .default(sql`now(3)`),
  },
  (t) => [index("lead_events_lead_created_idx").on(t.leadId, t.createdAt)],
);

// ─── redirects ────────────────────────────────────────────────────────────────

export const redirects = mysqlTable(
  "redirects",
  {
    id: int("id").primaryKey().autoincrement(),
    fromPath: varchar("from_path", { length: 500 }).notNull(),
    toPath: varchar("to_path", { length: 500 }).notNull(),
    statusCode: int("status_code").notNull().default(301),
    isActive: tinyint("is_active").notNull().default(1),
    ...timestamps,
  },
  (t) => [
    uniqueIndex("redirects_from_path_uq").on(t.fromPath),
    index("redirects_is_active_idx").on(t.isActive),
  ],
);

// ─── site_settings ────────────────────────────────────────────────────────────

export const siteSettings = mysqlTable("site_settings", {
  id: int("id").primaryKey().autoincrement(),
  siteKey: varchar("site_key", { length: 60 }).notNull().default("default"),
  businessName: varchar("business_name", { length: 200 }),
  phone: varchar("phone", { length: 30 }),
  whatsapp: varchar("whatsapp", { length: 30 }),
  email: varchar("email", { length: 254 }),
  address: varchar("address", { length: 300 }),
  gaId: varchar("ga_id", { length: 30 }),
  gscVerification: varchar("gsc_verification", { length: 100 }),
  schemaLatitude: varchar("schema_latitude", { length: 20 }),
  schemaLongitude: varchar("schema_longitude", { length: 20 }),
  updatedAt: datetime("updated_at", { mode: "date" })
    .notNull()
    .default(sql`now(3)`)
    .$onUpdate(() => new Date()),
});

// ─── Inferred types ───────────────────────────────────────────────────────────

export type Admin = typeof admins.$inferSelect;
export type MediaAsset = typeof mediaAssets.$inferSelect;
export type Service = typeof services.$inferSelect;
export type Area = typeof areas.$inferSelect;
export type ServiceAreaPage = typeof serviceAreaPages.$inferSelect;
export type Page = typeof pages.$inferSelect;
export type BlogCategory = typeof blogCategories.$inferSelect;
export type BlogPost = typeof blogPosts.$inferSelect;
export type FaqItem = typeof faqItems.$inferSelect;
export type Testimonial = typeof testimonials.$inferSelect;
export type Lead = typeof leads.$inferSelect;
export type LeadAttachment = typeof leadAttachments.$inferSelect;
export type LeadEvent = typeof leadEvents.$inferSelect;
export type Redirect = typeof redirects.$inferSelect;
export type SiteSettings = typeof siteSettings.$inferSelect;
