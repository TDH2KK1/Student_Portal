const { connect } = require('../config/connectDB');

async function fixRolesTable() {
    try {
        console.log('🔧 Fixing roles table...');
        
        // Drop the roles table completely
        await connect.query('DROP TABLE IF EXISTS `roles`;');
        console.log('✓ Dropped roles table');
        
        // Create fresh roles table
        await connect.query(`
            CREATE TABLE \`roles\` (
                \`id\` VARCHAR(36) NOT NULL,
                \`name\` VARCHAR(255) NOT NULL UNIQUE,
                \`description\` VARCHAR(255),
                \`createdAt\` DATETIME NOT NULL,
                \`updatedAt\` DATETIME NOT NULL,
                PRIMARY KEY (\`id\`)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
        `);
        console.log('✓ Created fresh roles table');
        
        // Insert default roles
        const { v4: uuidv4 } = require('uuid');
        const now = new Date();
        
        await connect.query(`
            INSERT INTO \`roles\` (id, name, description, createdAt, updatedAt) VALUES
            (?, 'admin', 'Administrator with full access', ?, ?),
            (?, 'staff', 'Staff with limited access', ?, ?),
            (?, 'teacher', 'Teacher role', ?, ?),
            (?, 'student', 'Student role', ?, ?);
        `, [
            uuidv4(), now, now,
            uuidv4(), now, now,
            uuidv4(), now, now,
            uuidv4(), now, now
        ]);
        console.log('✓ Inserted default roles');
        
        console.log('✅ Roles table fixed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error fixing roles table:', error);
        process.exit(1);
    }
}

fixRolesTable();
