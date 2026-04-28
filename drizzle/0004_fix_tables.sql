-- Drop old tables if they exist
DROP TABLE IF EXISTS activations;
DROP TABLE IF EXISTS staff;
DROP TABLE IF EXISTS ownerPassword;
DROP TABLE IF EXISTS staffSessions;

-- Create activations table
CREATE TABLE activations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  discordUsername VARCHAR(255) NOT NULL,
  discordId VARCHAR(64) NOT NULL,
  type ENUM('free', 'premium') NOT NULL,
  status ENUM('pending', 'completed', 'failed') DEFAULT 'pending' NOT NULL,
  stripePaymentId VARCHAR(255),
  ticketId VARCHAR(255),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
  INDEX idx_discordId (discordId),
  INDEX idx_status (status)
);

-- Create staff table
CREATE TABLE staff (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(320) NOT NULL UNIQUE,
  passwordHash VARCHAR(255) NOT NULL,
  role ENUM('moderator', 'owner') DEFAULT 'moderator' NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
  INDEX idx_email (email)
);

-- Create ownerPassword table
CREATE TABLE ownerPassword (
  id INT AUTO_INCREMENT PRIMARY KEY,
  passwordHash VARCHAR(255) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL
);

-- Create staffSessions table
CREATE TABLE staffSessions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  staffId INT NOT NULL,
  token VARCHAR(255) NOT NULL UNIQUE,
  expiresAt TIMESTAMP NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  INDEX idx_staffId (staffId),
  INDEX idx_token (token)
);
