const { connect } = require('../config/connectDB');

/**
 * Script kiểm tra tất cả foreign keys trong database
 * Chạy script này để xác nhận tất cả quan hệ đã được tạo trong MySQL
 */
const checkRelationships = async () => {
    try {
        console.log('🔍 BẮT ĐẦU KIỂM TRA QUAN HỆ DATABASE...\n');

        // 1. Kiểm tra tất cả foreign keys
        const [foreignKeys] = await connect.query(`
            SELECT 
                TABLE_NAME as tableName,
                COLUMN_NAME as columnName,
                CONSTRAINT_NAME as constraintName,
                REFERENCED_TABLE_NAME as referencedTable,
                REFERENCED_COLUMN_NAME as referencedColumn
            FROM
                INFORMATION_SCHEMA.KEY_COLUMN_USAGE
            WHERE
                REFERENCED_TABLE_SCHEMA = DATABASE()
                AND REFERENCED_TABLE_NAME IS NOT NULL
            ORDER BY TABLE_NAME, COLUMN_NAME;
        `);

        console.log('📊 DANH SÁCH TẤT CẢ FOREIGN KEYS:\n');
        console.log('═'.repeat(120));
        console.log(
            '│',
            'STT'.padEnd(5),
            '│',
            'Bảng'.padEnd(25),
            '│',
            'Cột FK'.padEnd(20),
            '│',
            'Tham chiếu đến'.padEnd(25),
            '│',
            'Cột'.padEnd(15),
            '│',
        );
        console.log('═'.repeat(120));

        foreignKeys.forEach((fk, index) => {
            console.log(
                '│',
                String(index + 1).padEnd(5),
                '│',
                fk.tableName.padEnd(25),
                '│',
                fk.columnName.padEnd(20),
                '│',
                fk.referencedTable.padEnd(25),
                '│',
                fk.referencedColumn.padEnd(15),
                '│',
            );
        });
        console.log('═'.repeat(120));
        console.log(`\n✅ TỔNG CỘNG: ${foreignKeys.length} FOREIGN KEYS\n`);

        // 2. Kiểm tra chi tiết từng bảng
        const expectedForeignKeys = [
            { table: 'users', column: 'roleId', references: 'roles' },
            { table: 'users', column: 'departmentId', references: 'departments' },
            { table: 'users', column: 'majorId', references: 'majors' },
            { table: 'users', column: 'classId', references: 'classes' },
            { table: 'majors', column: 'departmentId', references: 'departments' },
            { table: 'courses', column: 'departmentId', references: 'departments' },
            { table: 'courses', column: 'majorId', references: 'majors' },
            { table: 'classes', column: 'facultyId', references: 'departments' },
            { table: 'classes', column: 'teacherId', references: 'users' },
            { table: 'openCourses', column: 'courseId', references: 'courses' },
            { table: 'openCourses', column: 'departmentId', references: 'departments' },
            { table: 'openCourses', column: 'majorId', references: 'majors' },
            { table: 'openCourses', column: 'teacherId', references: 'users' },
            { table: 'studentOpenCourses', column: 'studentId', references: 'users' },
            { table: 'studentOpenCourses', column: 'openCourseId', references: 'openCourses' },
            { table: 'classSchedules', column: 'openCourseId', references: 'openCourses' },
            { table: 'classSchedules', column: 'teacherId', references: 'users' },
            { table: 'schedule', column: 'openCourseId', references: 'openCourses' },
            { table: 'schedule', column: 'teacherId', references: 'users' },
            { table: 'apiKeys', column: 'userId', references: 'users' },
        ];

        console.log('🔍 KIỂM TRA CHI TIẾT:\n');

        let allCorrect = true;
        const missing = [];
        const extra = [];

        // Kiểm tra các FK mong đợi
        expectedForeignKeys.forEach((expected) => {
            const found = foreignKeys.find(
                (fk) =>
                    fk.tableName === expected.table &&
                    fk.columnName === expected.column &&
                    fk.referencedTable === expected.references,
            );

            if (found) {
                console.log(`✅ ${expected.table}.${expected.column} → ${expected.references}`);
            } else {
                console.log(`❌ THIẾU: ${expected.table}.${expected.column} → ${expected.references}`);
                missing.push(expected);
                allCorrect = false;
            }
        });

        // Kiểm tra các FK không mong đợi (thừa)
        foreignKeys.forEach((fk) => {
            const expected = expectedForeignKeys.find(
                (exp) =>
                    exp.table === fk.tableName &&
                    exp.column === fk.columnName &&
                    exp.references === fk.referencedTable,
            );

            if (!expected) {
                console.log(`⚠️  THỪA: ${fk.tableName}.${fk.columnName} → ${fk.referencedTable}`);
                extra.push(fk);
            }
        });

        console.log('\n' + '═'.repeat(120));

        // 3. Kết quả tổng hợp
        if (allCorrect && extra.length === 0) {
            console.log('\n🎉 HOÀN HẢO! TẤT CẢ QUAN HỆ ĐÃ ĐƯỢC ĐỊNH NGHĨA ĐÚNG!\n');
            console.log('✅ Số FK mong đợi:', expectedForeignKeys.length);
            console.log('✅ Số FK thực tế:', foreignKeys.length);
            console.log('✅ Khớp 100%\n');
        } else {
            console.log('\n⚠️  CÓ VẤN ĐỀ!\n');
            if (missing.length > 0) {
                console.log(`❌ Thiếu ${missing.length} foreign keys:`);
                missing.forEach((m) => console.log(`   - ${m.table}.${m.column} → ${m.references}`));
            }
            if (extra.length > 0) {
                console.log(`⚠️  Thừa ${extra.length} foreign keys:`);
                extra.forEach((e) => console.log(`   - ${e.tableName}.${e.columnName} → ${e.referencedTable}`));
            }
        }

        console.log('\n' + '═'.repeat(120));

        // 4. Kiểm tra tất cả bảng
        const [tables] = await connect.query(`
            SELECT TABLE_NAME 
            FROM INFORMATION_SCHEMA.TABLES 
            WHERE TABLE_SCHEMA = DATABASE() 
                AND TABLE_TYPE = 'BASE TABLE'
            ORDER BY TABLE_NAME;
        `);

        console.log('\n📋 DANH SÁCH TẤT CẢ BẢNG TRONG DATABASE:\n');
        tables.forEach((table, index) => {
            const fkCount = foreignKeys.filter((fk) => fk.tableName === table.TABLE_NAME).length;
            console.log(`${index + 1}. ${table.TABLE_NAME.padEnd(30)} (${fkCount} foreign keys)`);
        });

        console.log(`\n✅ Tổng số bảng: ${tables.length}`);
        console.log('\n✅ HOÀN THÀNH KIỂM TRA!\n');

        process.exit(0);
    } catch (error) {
        console.error('❌ LỖI KHI KIỂM TRA:', error);
        process.exit(1);
    }
};

// Chạy script
checkRelationships();



