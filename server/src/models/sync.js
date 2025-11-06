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
    Schedule,
} = require('../models/associations');

const sync = async () => {
    // Sync theo thứ tự: bảng cha trước, bảng con sau
    await apiKeyModel.sync({ alter: true });
    await Department.sync({ alter: true });
    await Major.sync({ alter: true });
    await User.sync({ alter: true });
    await Course.sync({ alter: true });
    await Class.sync({ alter: true });
    await OpenCourse.sync({ alter: true });
    await StudentOpenCourses.sync({ alter: true });
    await ClassSchedules.sync({ alter: true });
    await Schedule.sync({ alter: true });

    console.log('✅ Tất cả các bảng đã được đồng bộ thành công!');
};

module.exports = sync;
