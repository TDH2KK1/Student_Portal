const User = require('./users.model');
const Department = require('./departments.model');
const Major = require('./majors.model');
const Course = require('./courses.model');
const Class = require('./class.model');
const OpenCourse = require('./openCourse.model');
const StudentOpenCourses = require('./studentOpenCourses.model');
const ClassSchedules = require('./classSchedules.model');
const Schedule = require('./schedule.model');

// Định nghĩa các mối quan hệ giữa các bảng

// ============ DEPARTMENT (KHOA) ============
// Department -> Majors (1-n)
Department.hasMany(Major, {
    foreignKey: 'departmentId',
    as: 'majors',
    onDelete: 'CASCADE',
});
Major.belongsTo(Department, {
    foreignKey: 'departmentId',
    as: 'department',
});

// Department -> Courses (1-n)
Department.hasMany(Course, {
    foreignKey: 'departmentId',
    as: 'courses',
    onDelete: 'CASCADE',
});
Course.belongsTo(Department, {
    foreignKey: 'departmentId',
    as: 'department',
});

// Department -> Users (1-n)
Department.hasMany(User, {
    foreignKey: 'departmentId',
    as: 'users',
    onDelete: 'SET NULL',
});
User.belongsTo(Department, {
    foreignKey: 'departmentId',
    as: 'department',
});

// Department -> Classes (1-n)
Department.hasMany(Class, {
    foreignKey: 'facultyId',
    as: 'classes',
    onDelete: 'CASCADE',
});
Class.belongsTo(Department, {
    foreignKey: 'facultyId',
    as: 'faculty',
});

// Department -> OpenCourses (1-n)
Department.hasMany(OpenCourse, {
    foreignKey: 'departmentId',
    as: 'openCourses',
    onDelete: 'CASCADE',
});
OpenCourse.belongsTo(Department, {
    foreignKey: 'departmentId',
    as: 'department',
});

// ============ MAJOR (NGÀNH HỌC) ============
// Major -> Courses (1-n)
Major.hasMany(Course, {
    foreignKey: 'majorId',
    as: 'courses',
    onDelete: 'CASCADE',
});
Course.belongsTo(Major, {
    foreignKey: 'majorId',
    as: 'major',
});

// Major -> Users (1-n)
Major.hasMany(User, {
    foreignKey: 'majorId',
    as: 'users',
    onDelete: 'SET NULL',
});
User.belongsTo(Major, {
    foreignKey: 'majorId',
    as: 'major',
});

// Major -> OpenCourses (1-n)
Major.hasMany(OpenCourse, {
    foreignKey: 'majorId',
    as: 'openCourses',
    onDelete: 'CASCADE',
});
OpenCourse.belongsTo(Major, {
    foreignKey: 'majorId',
    as: 'major',
});

// ============ COURSE (MÔN HỌC) ============
// Course -> OpenCourses (1-n)
Course.hasMany(OpenCourse, {
    foreignKey: 'courseId',
    as: 'openCourses',
    onDelete: 'CASCADE',
});
OpenCourse.belongsTo(Course, {
    foreignKey: 'courseId',
    as: 'course',
});

// ============ USER (NGƯỜI DÙNG - GIÁO VIÊN/SINH VIÊN) ============
// User (Teacher) -> Classes (1-n) - Giáo viên chủ nhiệm
User.hasMany(Class, {
    foreignKey: 'teacherId',
    as: 'managedClasses',
    onDelete: 'RESTRICT',
    constraints: false, // Tắt constraint để tránh circular dependency
});
Class.belongsTo(User, {
    foreignKey: 'teacherId',
    as: 'teacher',
    constraints: false, // Tắt constraint để tránh circular dependency
});

// User (Student) -> Class (n-1) - Sinh viên thuộc lớp
User.belongsTo(Class, {
    foreignKey: 'classId',
    as: 'class',
    constraints: false, // Tắt constraint để tránh circular dependency
});
Class.hasMany(User, {
    foreignKey: 'classId',
    as: 'students',
    onDelete: 'SET NULL',
});

// User (Teacher) -> OpenCourses (1-n) - Giáo viên giảng dạy
User.hasMany(OpenCourse, {
    foreignKey: 'teacherId',
    as: 'teachingCourses',
    onDelete: 'RESTRICT',
});
OpenCourse.belongsTo(User, {
    foreignKey: 'teacherId',
    as: 'teacher',
});

// User (Student) -> StudentOpenCourses (1-n) - Sinh viên đăng ký môn
User.hasMany(StudentOpenCourses, {
    foreignKey: 'studentId',
    as: 'registeredCourses',
    onDelete: 'CASCADE',
});
StudentOpenCourses.belongsTo(User, {
    foreignKey: 'studentId',
    as: 'student',
});

// User (Teacher) -> ClassSchedules (1-n) - Giáo viên dạy theo lịch
User.hasMany(ClassSchedules, {
    foreignKey: 'teacherId',
    as: 'schedules',
    onDelete: 'RESTRICT',
});
ClassSchedules.belongsTo(User, {
    foreignKey: 'teacherId',
    as: 'teacher',
});

// ============ OPENCOURSE (LỚP HỌC PHẦN) ============
// OpenCourse -> StudentOpenCourses (1-n)
OpenCourse.hasMany(StudentOpenCourses, {
    foreignKey: 'openCourseId',
    as: 'students',
    onDelete: 'CASCADE',
});
StudentOpenCourses.belongsTo(OpenCourse, {
    foreignKey: 'openCourseId',
    as: 'openCourse',
});

// OpenCourse -> ClassSchedules (1-n)
OpenCourse.hasMany(ClassSchedules, {
    foreignKey: 'openCourseId',
    as: 'schedules',
    onDelete: 'CASCADE',
});
ClassSchedules.belongsTo(OpenCourse, {
    foreignKey: 'openCourseId',
    as: 'openCourse',
});

// ============ SCHEDULE (LỊCH HỌC MỚI) ============
// User (Teacher) -> Schedule (1-n) - Giáo viên dạy theo lịch
User.hasMany(Schedule, {
    foreignKey: 'teacherId',
    as: 'teachingSchedules',
    onDelete: 'RESTRICT',
});
Schedule.belongsTo(User, {
    foreignKey: 'teacherId',
    as: 'teacher',
});

// OpenCourse -> Schedule (1-n)
OpenCourse.hasMany(Schedule, {
    foreignKey: 'openCourseId',
    as: 'courseSchedules',
    onDelete: 'CASCADE',
});
Schedule.belongsTo(OpenCourse, {
    foreignKey: 'openCourseId',
    as: 'openCourse',
});

module.exports = {
    User,
    Department,
    Major,
    Course,
    Class,
    OpenCourse,
    StudentOpenCourses,
    ClassSchedules,
    Schedule,
};
