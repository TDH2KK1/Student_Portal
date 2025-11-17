const apiKeyModel = require('../models/apiKey.model');

// Import associations để thiết lập mối quan hệ
const {
    User,
    Department,
    Major,
    Course,
    Class,
    OpenCourse,
    StudentOpenCourses,
    ClassSchedules,
    Role,
} = require('../models/associations');

const syncForce = async () => {
    try {
        console.log('🔄 Bắt đầu đồng bộ database với ...');
        console.log('⚠️  CẢNH BÁO: Tất cả dữ liệu sẽ bị xóa!');

        // Sync theo thứ tự: bảng con trước (để drop), bảng cha sau
        await ClassSchedules.sync({});
        console.log('✅ ClassSchedules synced');

        await StudentOpenCourses.sync({});
        console.log('✅ StudentOpenCourses synced');

        await OpenCourse.sync({});
        console.log('✅ OpenCourse synced');

        await Class.sync({});
        console.log('✅ Class synced');

        await Course.sync({});
        console.log('✅ Course synced');

        await User.sync({});
        console.log('✅ User synced');

        await Major.sync({});
        console.log('✅ Major synced');

        await Department.sync({});
        console.log('✅ Department synced');

        await apiKeyModel.sync({});
        console.log('✅ ApiKey synced');

        await Role.sync({ alter: true });
        console.log('✅ Role synced');

        console.log('\n✅ Tất cả các bảng đã được đồng bộ thành công với !');
        console.log('📝 Lưu ý: Tất cả dữ liệu cũ đã bị xóa.');

        process.exit(0);
    } catch (error) {
        console.error('❌ Lỗi khi đồng bộ database:', error);
        process.exit(1);
    }
};

module.exports = syncForce;
