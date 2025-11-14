// Import trực tiếp models KHÔNG qua associations để tránh foreign key constraints
const apiKeyModel = require('../models/apiKey.model');
const User = require('../models/users.model');
const Department = require('../models/departments.model');
const Major = require('../models/majors.model');
const Course = require('../models/courses.model');
const Class = require('../models/class.model');
const OpenCourse = require('../models/openCourse.model');
const StudentOpenCourses = require('../models/studentOpenCourses.model');
const ClassSchedules = require('../models/classSchedules.model');
const Schedule = require('../models/schedule.model');
const dropAllTables = require('./dropAllTables');
const Role = require('../models/role.model');

const sync = async () => {
    try {
        // Bước 0: XÓA TẤT CẢ CÁC BẢNG CŨ (chỉ chạy một lần để fix lỗi)
        // CẢNH BÁO: Uncomment dòng dưới chỉ khi muốn XÓA TOÀN BỘ DỮ LIỆU và tạo lại từ đầu!
        // await dropAllTables();

        // Sync models TRƯỚC KHI load associations
        // Điều này tránh circular dependency giữa User và Class

        console.log('🔄 Bắt đầu đồng bộ các bảng...');

        // Bước 1: Sync các bảng không có circular dependency
        await apiKeyModel.sync({ alter: true });
        console.log('✓ apiKeys synced');

        await Department.sync({ alter: true });
        console.log('✓ departments synced');

        await Major.sync({ alter: true });
        console.log('✓ majors synced');

        await Course.sync({ alter: true });
        console.log('✓ courses synced');

        // Bước 2: Sync User và Class (không có foreign key constraints ở mức model)
        await User.sync({ alter: true });
        console.log('✓ users synced');

        await Class.sync({ alter: true });
        console.log('✓ classes synced');

        // Bước 3: Sync các bảng còn lại
        await OpenCourse.sync({ alter: true });
        console.log('✓ openCourses synced');

        await Role.sync({ alter: true });
        console.log('✓ roles synced');

        await StudentOpenCourses.sync({ alter: true });
        console.log('✓ studentOpenCourses synced');

        await ClassSchedules.sync({ alter: true });
        console.log('✓ classSchedules synced');

        await Schedule.sync({ alter: true });
        console.log('✓ schedules synced');

        // Bước 4: Load associations SAU KHI tất cả bảng đã được tạo
        require('../models/associations');
        console.log('✓ associations loaded');

        console.log('✅ Tất cả các bảng đã được đồng bộ thành công!');
    } catch (error) {
        console.error('❌ Lỗi khi đồng bộ:', error);
        throw error;
    }
};

module.exports = sync;
