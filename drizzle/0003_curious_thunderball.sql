CREATE TABLE `staffSessions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`staffId` int NOT NULL,
	`token` varchar(255) NOT NULL,
	`expiresAt` timestamp NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `staffSessions_id` PRIMARY KEY(`id`),
	CONSTRAINT `staffSessions_token_unique` UNIQUE(`token`)
);
--> statement-breakpoint
ALTER TABLE `staff` ADD `passwordHash` varchar(255) NOT NULL;