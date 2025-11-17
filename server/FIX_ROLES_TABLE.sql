-- ============================================================================
-- FIX ROLES TABLE - Too many keys error
-- ============================================================================
-- Chạy script này trong MySQL Workbench để fix lỗi "Too many keys"

-- Step 1: Drop roles table
DROP TABLE IF EXISTS `roles`;

-- Step 2: Create fresh roles table
CREATE TABLE `roles` (
    `id` VARCHAR(36) NOT NULL,
    `name` VARCHAR(255) NOT NULL,
    `description` VARCHAR(255),
    `createdAt` DATETIME NOT NULL,
    `updatedAt` DATETIME NOT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `unique_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Step 3: Insert default roles
INSERT INTO `roles` (id, name, description, createdAt, updatedAt) VALUES
(UUID(), 'admin', 'Administrator with full access', NOW(), NOW()),
(UUID(), 'staff', 'Staff with limited access (CR_U only)', NOW(), NOW()),
(UUID(), 'teacher', 'Teacher role', NOW(), NOW()),
(UUID(), 'student', 'Student role', NOW(), NOW());

-- Step 4: Verify
SELECT * FROM roles;

-- ============================================================================
-- DONE! Now restart your server
-- ============================================================================

