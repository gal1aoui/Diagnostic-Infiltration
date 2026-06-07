CREATE TABLE `admins` (
	`id` int AUTO_INCREMENT NOT NULL,
	`email` varchar(254) NOT NULL,
	`password_hash` varchar(255) NOT NULL,
	`role` varchar(50) NOT NULL DEFAULT 'admin',
	`last_login_at` datetime,
	`created_at` datetime NOT NULL DEFAULT now(3),
	`updated_at` datetime NOT NULL DEFAULT now(3),
	CONSTRAINT `admins_id` PRIMARY KEY(`id`),
	CONSTRAINT `admins_email_uq` UNIQUE(`email`)
);
--> statement-breakpoint
CREATE TABLE `areas` (
	`id` int AUTO_INCREMENT NOT NULL,
	`locale` varchar(10) NOT NULL DEFAULT 'fr-CH',
	`slug` varchar(160) NOT NULL,
	`name` varchar(120) NOT NULL,
	`canton` varchar(50),
	`summary` text,
	`body_markdown` longtext,
	`seo_title` varchar(70),
	`seo_description` varchar(160),
	`is_published` tinyint NOT NULL DEFAULT 0,
	`created_at` datetime NOT NULL DEFAULT now(3),
	`updated_at` datetime NOT NULL DEFAULT now(3),
	CONSTRAINT `areas_id` PRIMARY KEY(`id`),
	CONSTRAINT `areas_locale_slug_uq` UNIQUE(`locale`,`slug`)
);
--> statement-breakpoint
CREATE TABLE `blog_categories` (
	`id` int AUTO_INCREMENT NOT NULL,
	`locale` varchar(10) NOT NULL DEFAULT 'fr-CH',
	`slug` varchar(120) NOT NULL,
	`name` varchar(120) NOT NULL,
	CONSTRAINT `blog_categories_id` PRIMARY KEY(`id`),
	CONSTRAINT `blog_categories_locale_slug_uq` UNIQUE(`locale`,`slug`)
);
--> statement-breakpoint
CREATE TABLE `blog_posts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`locale` varchar(10) NOT NULL DEFAULT 'fr-CH',
	`category_id` int,
	`slug` varchar(200) NOT NULL,
	`title` varchar(200) NOT NULL,
	`excerpt` text,
	`body_markdown` longtext,
	`seo_title` varchar(70),
	`seo_description` varchar(160),
	`hero_media_id` int,
	`published_at` datetime,
	`is_published` tinyint NOT NULL DEFAULT 0,
	`created_at` datetime NOT NULL DEFAULT now(3),
	`updated_at` datetime NOT NULL DEFAULT now(3),
	CONSTRAINT `blog_posts_id` PRIMARY KEY(`id`),
	CONSTRAINT `blog_posts_locale_slug_uq` UNIQUE(`locale`,`slug`)
);
--> statement-breakpoint
CREATE TABLE `faq_items` (
	`id` int AUTO_INCREMENT NOT NULL,
	`service_id` int,
	`service_area_page_id` int,
	`page_id` int,
	`blog_post_id` int,
	`question` varchar(500) NOT NULL,
	`answer` text NOT NULL,
	`sort_order` int NOT NULL DEFAULT 0,
	`is_published` tinyint NOT NULL DEFAULT 1,
	CONSTRAINT `faq_items_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `lead_events` (
	`id` int AUTO_INCREMENT NOT NULL,
	`lead_id` int NOT NULL,
	`event_type` varchar(60) NOT NULL,
	`notes` text,
	`actor_admin_id` int,
	`created_at` datetime NOT NULL DEFAULT now(3),
	CONSTRAINT `lead_events_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `leads` (
	`id` int AUTO_INCREMENT NOT NULL,
	`full_name` varchar(120) NOT NULL,
	`email` varchar(254) NOT NULL,
	`phone` varchar(30) NOT NULL,
	`service_slug` varchar(160),
	`area_slug` varchar(160),
	`message` text,
	`preferred_contact_method` varchar(20) NOT NULL DEFAULT 'phone',
	`status` varchar(30) NOT NULL DEFAULT 'new',
	`source_page` varchar(500),
	`utm_source` varchar(100),
	`utm_medium` varchar(100),
	`utm_campaign` varchar(150),
	`created_at` datetime NOT NULL DEFAULT now(3),
	`updated_at` datetime NOT NULL DEFAULT now(3),
	CONSTRAINT `leads_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `media_assets` (
	`id` int AUTO_INCREMENT NOT NULL,
	`storage_key` varchar(500) NOT NULL,
	`alt_text` varchar(300) NOT NULL DEFAULT '',
	`mime_type` varchar(100) NOT NULL,
	`width` int,
	`height` int,
	`size_bytes` int,
	`created_at` datetime NOT NULL DEFAULT now(3),
	CONSTRAINT `media_assets_id` PRIMARY KEY(`id`),
	CONSTRAINT `media_assets_storage_key_uq` UNIQUE(`storage_key`)
);
--> statement-breakpoint
CREATE TABLE `pages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`locale` varchar(10) NOT NULL DEFAULT 'fr-CH',
	`page_key` varchar(80) NOT NULL,
	`slug` varchar(160) NOT NULL,
	`title` varchar(200) NOT NULL,
	`body_markdown` longtext,
	`seo_title` varchar(70),
	`seo_description` varchar(160),
	`is_published` tinyint NOT NULL DEFAULT 0,
	`updated_at` datetime NOT NULL DEFAULT now(3),
	CONSTRAINT `pages_id` PRIMARY KEY(`id`),
	CONSTRAINT `pages_locale_page_key_uq` UNIQUE(`locale`,`page_key`),
	CONSTRAINT `pages_locale_slug_uq` UNIQUE(`locale`,`slug`)
);
--> statement-breakpoint
CREATE TABLE `redirects` (
	`id` int AUTO_INCREMENT NOT NULL,
	`from_path` varchar(500) NOT NULL,
	`to_path` varchar(500) NOT NULL,
	`status_code` int NOT NULL DEFAULT 301,
	`is_active` tinyint NOT NULL DEFAULT 1,
	`created_at` datetime NOT NULL DEFAULT now(3),
	`updated_at` datetime NOT NULL DEFAULT now(3),
	CONSTRAINT `redirects_id` PRIMARY KEY(`id`),
	CONSTRAINT `redirects_from_path_uq` UNIQUE(`from_path`)
);
--> statement-breakpoint
CREATE TABLE `service_area_pages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`locale` varchar(10) NOT NULL DEFAULT 'fr-CH',
	`service_id` int NOT NULL,
	`area_id` int NOT NULL,
	`slug` varchar(220) NOT NULL,
	`h1` varchar(200) NOT NULL,
	`intro` text,
	`body_markdown` longtext,
	`seo_title` varchar(70),
	`seo_description` varchar(160),
	`is_published` tinyint NOT NULL DEFAULT 0,
	`created_at` datetime NOT NULL DEFAULT now(3),
	`updated_at` datetime NOT NULL DEFAULT now(3),
	CONSTRAINT `service_area_pages_id` PRIMARY KEY(`id`),
	CONSTRAINT `sap_locale_service_area_uq` UNIQUE(`locale`,`service_id`,`area_id`),
	CONSTRAINT `sap_locale_slug_uq` UNIQUE(`locale`,`slug`)
);
--> statement-breakpoint
CREATE TABLE `services` (
	`id` int AUTO_INCREMENT NOT NULL,
	`locale` varchar(10) NOT NULL DEFAULT 'fr-CH',
	`slug` varchar(160) NOT NULL,
	`title` varchar(200) NOT NULL,
	`summary` text,
	`body_markdown` longtext,
	`seo_title` varchar(70),
	`seo_description` varchar(160),
	`hero_media_id` int,
	`is_published` tinyint NOT NULL DEFAULT 0,
	`sort_order` int NOT NULL DEFAULT 0,
	`created_at` datetime NOT NULL DEFAULT now(3),
	`updated_at` datetime NOT NULL DEFAULT now(3),
	CONSTRAINT `services_id` PRIMARY KEY(`id`),
	CONSTRAINT `services_locale_slug_uq` UNIQUE(`locale`,`slug`)
);
--> statement-breakpoint
CREATE TABLE `site_settings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`site_key` varchar(60) NOT NULL DEFAULT 'default',
	`business_name` varchar(200),
	`phone` varchar(30),
	`whatsapp` varchar(30),
	`email` varchar(254),
	`address` varchar(300),
	`ga_id` varchar(30),
	`gsc_verification` varchar(100),
	`schema_latitude` varchar(20),
	`schema_longitude` varchar(20),
	`updated_at` datetime NOT NULL DEFAULT now(3),
	CONSTRAINT `site_settings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `testimonials` (
	`id` int AUTO_INCREMENT NOT NULL,
	`service_id` int,
	`service_area_page_id` int,
	`client_name` varchar(120) NOT NULL,
	`locality` varchar(100),
	`rating` tinyint,
	`quote` text NOT NULL,
	`is_published` tinyint NOT NULL DEFAULT 1,
	`sort_order` int NOT NULL DEFAULT 0,
	CONSTRAINT `testimonials_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `blog_posts` ADD CONSTRAINT `blog_posts_category_id_blog_categories_id_fk` FOREIGN KEY (`category_id`) REFERENCES `blog_categories`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `blog_posts` ADD CONSTRAINT `blog_posts_hero_media_id_media_assets_id_fk` FOREIGN KEY (`hero_media_id`) REFERENCES `media_assets`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `faq_items` ADD CONSTRAINT `faq_items_service_id_services_id_fk` FOREIGN KEY (`service_id`) REFERENCES `services`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `faq_items` ADD CONSTRAINT `faq_items_service_area_page_id_service_area_pages_id_fk` FOREIGN KEY (`service_area_page_id`) REFERENCES `service_area_pages`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `faq_items` ADD CONSTRAINT `faq_items_page_id_pages_id_fk` FOREIGN KEY (`page_id`) REFERENCES `pages`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `faq_items` ADD CONSTRAINT `faq_items_blog_post_id_blog_posts_id_fk` FOREIGN KEY (`blog_post_id`) REFERENCES `blog_posts`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `lead_events` ADD CONSTRAINT `lead_events_lead_id_leads_id_fk` FOREIGN KEY (`lead_id`) REFERENCES `leads`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `lead_events` ADD CONSTRAINT `lead_events_actor_admin_id_admins_id_fk` FOREIGN KEY (`actor_admin_id`) REFERENCES `admins`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `service_area_pages` ADD CONSTRAINT `service_area_pages_service_id_services_id_fk` FOREIGN KEY (`service_id`) REFERENCES `services`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `service_area_pages` ADD CONSTRAINT `service_area_pages_area_id_areas_id_fk` FOREIGN KEY (`area_id`) REFERENCES `areas`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `services` ADD CONSTRAINT `services_hero_media_id_media_assets_id_fk` FOREIGN KEY (`hero_media_id`) REFERENCES `media_assets`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `testimonials` ADD CONSTRAINT `testimonials_service_id_services_id_fk` FOREIGN KEY (`service_id`) REFERENCES `services`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `testimonials` ADD CONSTRAINT `testimonials_service_area_page_id_service_area_pages_id_fk` FOREIGN KEY (`service_area_page_id`) REFERENCES `service_area_pages`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `areas_canton_published_idx` ON `areas` (`canton`,`is_published`);--> statement-breakpoint
CREATE INDEX `blog_posts_published_date_idx` ON `blog_posts` (`is_published`,`published_at`);--> statement-breakpoint
CREATE INDEX `blog_posts_category_published_idx` ON `blog_posts` (`category_id`,`is_published`,`published_at`);--> statement-breakpoint
CREATE INDEX `faq_service_sort_idx` ON `faq_items` (`service_id`,`sort_order`);--> statement-breakpoint
CREATE INDEX `faq_sap_sort_idx` ON `faq_items` (`service_area_page_id`,`sort_order`);--> statement-breakpoint
CREATE INDEX `faq_page_sort_idx` ON `faq_items` (`page_id`,`sort_order`);--> statement-breakpoint
CREATE INDEX `faq_blog_sort_idx` ON `faq_items` (`blog_post_id`,`sort_order`);--> statement-breakpoint
CREATE INDEX `lead_events_lead_created_idx` ON `lead_events` (`lead_id`,`created_at`);--> statement-breakpoint
CREATE INDEX `leads_status_created_idx` ON `leads` (`status`,`created_at`);--> statement-breakpoint
CREATE INDEX `leads_service_area_created_idx` ON `leads` (`service_slug`,`area_slug`,`created_at`);--> statement-breakpoint
CREATE INDEX `leads_email_idx` ON `leads` (`email`);--> statement-breakpoint
CREATE INDEX `leads_phone_idx` ON `leads` (`phone`);--> statement-breakpoint
CREATE INDEX `media_assets_created_at_idx` ON `media_assets` (`created_at`);--> statement-breakpoint
CREATE INDEX `redirects_is_active_idx` ON `redirects` (`is_active`);--> statement-breakpoint
CREATE INDEX `sap_published_idx` ON `service_area_pages` (`is_published`);--> statement-breakpoint
CREATE INDEX `services_published_sort_idx` ON `services` (`is_published`,`sort_order`);--> statement-breakpoint
CREATE INDEX `testimonials_service_published_idx` ON `testimonials` (`service_id`,`is_published`);--> statement-breakpoint
CREATE INDEX `testimonials_sap_published_idx` ON `testimonials` (`service_area_page_id`,`is_published`);