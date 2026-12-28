-- Smart AI Farming - MySQL Schema (XAMPP / phpMyAdmin)
-- Single-table equivalent of the original MongoDB User model

CREATE DATABASE IF NOT EXISTS smart_ai_farming
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE smart_ai_farming;

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  password VARCHAR(255) NOT NULL,
  resetPasswordToken VARCHAR(255) DEFAULT NULL,
  resetPasswordExpire DATETIME DEFAULT NULL,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uniq_users_email (email),
  KEY idx_users_reset_token (resetPasswordToken)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
