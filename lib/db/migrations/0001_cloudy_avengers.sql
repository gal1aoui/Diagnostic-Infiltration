CREATE TABLE `lead_attachments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`lead_id` int NOT NULL,
	`storage_key` varchar(500) NOT NULL,
	`original_filename` varchar(255) NOT NULL,
	`mime_type` varchar(100) NOT NULL,
	`size_bytes` int NOT NULL,
	`created_at` datetime NOT NULL DEFAULT now(3),
	CONSTRAINT `lead_attachments_id` PRIMARY KEY(`id`),
	CONSTRAINT `lead_attachments_storage_key_uq` UNIQUE(`storage_key`)
);
--> statement-breakpoint
ALTER TABLE `lead_attachments` ADD CONSTRAINT `lead_attachments_lead_id_leads_id_fk` FOREIGN KEY (`lead_id`) REFERENCES `leads`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `lead_attachments_lead_created_idx` ON `lead_attachments` (`lead_id`,`created_at`);