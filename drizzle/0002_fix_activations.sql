-- Drop old activations table if exists
DROP TABLE IF EXISTS `activations`;

-- Create new activations table with correct schema
CREATE TABLE `activations` (
  `id` int AUTO_INCREMENT NOT NULL,
  `discordUsername` varchar(255) NOT NULL,
  `discordId` varchar(64) NOT NULL,
  `type` enum('free','premium') NOT NULL,
  `status` enum('pending','completed','failed') NOT NULL DEFAULT 'pending',
  `stripePaymentId` varchar(255),
  `ticketId` varchar(255),
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `activations_id` PRIMARY KEY(`id`)
);
