CREATE TABLE `ownerPassword` (
	`id` int AUTO_INCREMENT NOT NULL,
	`passwordHash` varchar(255) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `ownerPassword_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `staff` (
	`id` int AUTO_INCREMENT NOT NULL,
	`email` varchar(320) NOT NULL,
	`role` enum('moderator','owner') NOT NULL DEFAULT 'moderator',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `staff_id` PRIMARY KEY(`id`),
	CONSTRAINT `staff_email_unique` UNIQUE(`email`)
);
--> statement-breakpoint
DROP TABLE `orders`;--> statement-breakpoint
DROP TABLE `products`;--> statement-breakpoint
DROP TABLE `ranks`;--> statement-breakpoint
ALTER TABLE `activations` MODIFY COLUMN `status` enum('pending','completed','failed') NOT NULL DEFAULT 'pending';--> statement-breakpoint
ALTER TABLE `activations` ADD `discordUsername` varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE `activations` ADD `discordId` varchar(64) NOT NULL;--> statement-breakpoint
ALTER TABLE `activations` ADD `type` enum('free','premium') NOT NULL;--> statement-breakpoint
ALTER TABLE `activations` ADD `stripePaymentId` varchar(255);--> statement-breakpoint
ALTER TABLE `activations` ADD `ticketId` varchar(255);--> statement-breakpoint
ALTER TABLE `activations` DROP COLUMN `userId`;--> statement-breakpoint
ALTER TABLE `activations` DROP COLUMN `characterName`;--> statement-breakpoint
ALTER TABLE `activations` DROP COLUMN `email`;--> statement-breakpoint
ALTER TABLE `activations` DROP COLUMN `phone`;