const { connect } = require('../config/connectDB');
const dropAllTables = require('./dropAllTables');

const sync = async () => {
    try {
        // Bước 0: XÓA TẤT CẢ CÁC BẢNG CŨ (chỉ chạy một lần để fix lỗi)
        // CẢNH BÁO: Uncomment dòng dưới chỉ khi muốn XÓA TOÀN BỘ DỮ LIỆU và tạo lại từ đầu!
        // await dropAllTables();

        console.log('🔄 Bắt đầu đồng bộ các bảng...');

        // ⚠️ QUAN TRỌNG: Load associations TRƯỚC KHI sync
        // Điều này cho phép Sequelize tự động tạo foreign keys
        console.log('📦 Đang load associations...');
        require('../models/associations');
        console.log('✓ Đã load associations');

        // Sync toàn bộ database với tất cả associations
        console.log('🔄 Đang sync toàn bộ database với foreign keys...');
        await connect.sync({});
        console.log('✓ Database đã được sync với đầy đủ foreign keys');

        console.log('✅ Tất cả các bảng đã được đồng bộ thành công!');
    } catch (error) {
        console.error('❌ Lỗi khi đồng bộ:', error);
        throw error;
    }
};

module.exports = sync;
