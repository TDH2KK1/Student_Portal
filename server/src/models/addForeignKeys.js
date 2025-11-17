const { connect } = require('../config/connectDB');

/**
 * Script thêm TẤT CẢ foreign keys vào database
 * Chạy script này để thêm foreign keys mà Sequelize không tạo tự động
 */
const addForeignKeys = async () => {
    try {
        console.log('🔧 BẮT ĐẦU THÊM FOREIGN KEYS VÀO DATABASE...\n');

        // Danh sách tất cả foreign keys cần thêm
        const foreignKeys = [
            // users table
            {
                table: 'users',
                column: 'roleId',
                references: 'roles',
                onDelete: 'RESTRICT',
                onUpdate: 'CASCADE',
            },
            {
                table: 'users',
                column: 'departmentId',
                references: 'departments',
                onDelete: 'SET NULL',
                onUpdate: 'CASCADE',
            },
            {
                table: 'users',
                column: 'majorId',
                references: 'majors',
                onDelete: 'SET NULL',
                onUpdate: 'CASCADE',
            },
            {
                table: 'users',
                column: 'classId',
                references: 'classes',
                onDelete: 'SET NULL',
                onUpdate: 'CASCADE',
            },

            // majors table
            {
                table: 'majors',
                column: 'departmentId',
                references: 'departments',
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE',
            },

            // courses table
            {
                table: 'courses',
                column: 'departmentId',
                references: 'departments',
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE',
            },
            {
                table: 'courses',
                column: 'majorId',
                references: 'majors',
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE',
            },

            // classes table
            {
                table: 'classes',
                column: 'facultyId',
                references: 'departments',
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE',
            },
            {
                table: 'classes',
                column: 'teacherId',
                references: 'users',
                onDelete: 'RESTRICT',
                onUpdate: 'CASCADE',
            },

            // openCourses table
            {
                table: 'openCourses',
                column: 'courseId',
                references: 'courses',
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE',
            },
            {
                table: 'openCourses',
                column: 'departmentId',
                references: 'departments',
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE',
            },
            {
                table: 'openCourses',
                column: 'majorId',
                references: 'majors',
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE',
            },
            {
                table: 'openCourses',
                column: 'teacherId',
                references: 'users',
                onDelete: 'RESTRICT',
                onUpdate: 'CASCADE',
            },

            // studentOpenCourses table
            {
                table: 'studentOpenCourses',
                column: 'studentId',
                references: 'users',
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE',
            },
            {
                table: 'studentOpenCourses',
                column: 'openCourseId',
                references: 'openCourses',
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE',
            },

            // classSchedules table
            {
                table: 'classSchedules',
                column: 'openCourseId',
                references: 'openCourses',
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE',
            },
            {
                table: 'classSchedules',
                column: 'teacherId',
                references: 'users',
                onDelete: 'RESTRICT',
                onUpdate: 'CASCADE',
            },

            // schedule table
            {
                table: 'schedule',
                column: 'openCourseId',
                references: 'openCourses',
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE',
            },
            {
                table: 'schedule',
                column: 'teacherId',
                references: 'users',
                onDelete: 'RESTRICT',
                onUpdate: 'CASCADE',
            },

            // apiKeys table
            {
                table: 'apiKeys',
                column: 'userId',
                references: 'users',
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE',
            },
        ];

        let successCount = 0;
        let skipCount = 0;
        let errorCount = 0;

        // Tắt foreign key checks tạm thời
        await connect.query('SET FOREIGN_KEY_CHECKS = 0');
        console.log('✓ Đã tắt foreign key checks\n');

        // Thêm từng foreign key
        for (const fk of foreignKeys) {
            const constraintName = `${fk.table}_${fk.column}_foreign`;

            try {
                // Kiểm tra xem constraint đã tồn tại chưa
                const [existing] = await connect.query(`
                    SELECT CONSTRAINT_NAME
                    FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
                    WHERE TABLE_SCHEMA = DATABASE()
                        AND TABLE_NAME = '${fk.table}'
                        AND COLUMN_NAME = '${fk.column}'
                        AND REFERENCED_TABLE_NAME = '${fk.references}'
                `);

                if (existing.length > 0) {
                    console.log(`⏭️  BỎ QUA: ${fk.table}.${fk.column} → ${fk.references} (đã tồn tại)`);
                    skipCount++;
                    continue;
                }

                // Thêm foreign key
                const sql = `
                    ALTER TABLE \`${fk.table}\`
                    ADD CONSTRAINT \`${constraintName}\`
                    FOREIGN KEY (\`${fk.column}\`)
                    REFERENCES \`${fk.references}\` (\`id\`)
                    ON DELETE ${fk.onDelete}
                    ON UPDATE ${fk.onUpdate}
                `;

                await connect.query(sql);
                console.log(`✅ THÀNH CÔNG: ${fk.table}.${fk.column} → ${fk.references}`);
                successCount++;
            } catch (error) {
                console.error(`❌ LỖI: ${fk.table}.${fk.column} → ${fk.references}`);
                console.error(`   ${error.message}`);
                errorCount++;
            }
        }

        // Bật lại foreign key checks
        await connect.query('SET FOREIGN_KEY_CHECKS = 1');
        console.log('\n✓ Đã bật lại foreign key checks');

        console.log('\n' + '═'.repeat(80));
        console.log(`\n📊 KẾT QUẢ:`);
        console.log(`   ✅ Thành công: ${successCount}/${foreignKeys.length}`);
        console.log(`   ⏭️  Bỏ qua (đã tồn tại): ${skipCount}`);
        console.log(`   ❌ Lỗi: ${errorCount}`);

        if (successCount + skipCount === foreignKeys.length) {
            console.log('\n🎉 HOÀN HẢO! TẤT CẢ FOREIGN KEYS ĐÃ ĐƯỢC THÊM!\n');
        } else {
            console.log('\n⚠️  CÓ MỘT SỐ FOREIGN KEYS CHƯA ĐƯỢC THÊM. VUI LÒNG KIỂM TRA LẠI!\n');
        }

        process.exit(0);
    } catch (error) {
        console.error('\n❌ LỖI NGHIÊM TRỌNG:', error);
        process.exit(1);
    }
};

// Chạy script
addForeignKeys();
