const { connect } = require('../config/connectDB');

const dropAllTables = async () => {
    try {
        console.log('🗑️  Bắt đầu xóa tất cả các bảng...');

        // Tắt foreign key checks tạm thời
        await connect.query('SET FOREIGN_KEY_CHECKS = 0');
        console.log('✓ Đã tắt foreign key checks');

        // Lấy danh sách tất cả các bảng
        const [tables] = await connect.query(
            "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA = DATABASE() AND TABLE_TYPE = 'BASE TABLE'",
        );

        console.log(`📋 Tìm thấy ${tables.length} bảng:`, tables.map((t) => t.TABLE_NAME).join(', '));

        // Xóa từng bảng
        for (const table of tables) {
            const tableName = table.TABLE_NAME;
            await connect.query(`DROP TABLE IF EXISTS \`${tableName}\``);
            console.log(`  ✓ Đã xóa bảng: ${tableName}`);
        }

        // Bật lại foreign key checks
        await connect.query('SET FOREIGN_KEY_CHECKS = 1');
        console.log('✓ Đã bật lại foreign key checks');

        console.log('✅ Đã xóa tất cả các bảng thành công!');
        console.log('💡 Bây giờ server sẽ tự động tạo lại các bảng...');
    } catch (error) {
        console.error('❌ Lỗi khi xóa bảng:', error);
        throw error;
    }
};

module.exports = dropAllTables;
