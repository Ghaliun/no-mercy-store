-- Check if column exists and add if not
ALTER TABLE `activations` 
ADD COLUMN IF NOT EXISTS `discordUsername` varchar(255) NOT NULL;

-- Verify table structure
DESCRIBE `activations`;
