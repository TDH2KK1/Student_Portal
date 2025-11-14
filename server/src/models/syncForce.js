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
} = require('../models/associations');

const syncForce = async () => {
    try {
        console.log('🔄 Bắt đầu đồng bộ database với force: true...');
        console.log('⚠️  CẢNH BÁO: Tất cả dữ liệu sẽ bị xóa!');

        // Sync theo thứ tự: bảng con trước (để drop), bảng cha sau
        await ClassSchedules.sync({ force: true });
        console.log('✅ ClassSchedules synced');

        await StudentOpenCourses.sync({ force: true });
        console.log('✅ StudentOpenCourses synced');

        await OpenCourse.sync({ force: true });
        console.log('✅ OpenCourse synced');

        await Class.sync({ force: true });
        console.log('✅ Class synced');

        await Course.sync({ force: true });
        console.log('✅ Course synced');

        await User.sync({ force: true });
        console.log('✅ User synced');

        await Major.sync({ force: true });
        console.log('✅ Major synced');

        await Department.sync({ force: true });
        console.log('✅ Department synced');

        await apiKeyModel.sync({ force: true });
        console.log('✅ ApiKey synced');

        console.log('\n✅ Tất cả các bảng đã được đồng bộ thành công với force: true!');
        console.log('📝 Lưu ý: Tất cả dữ liệu cũ đã bị xóa.');

        process.exit(0);
    } catch (error) {
        console.error('❌ Lỗi khi đồng bộ database:', error);
        process.exit(1);
    }
};

syncForce();











