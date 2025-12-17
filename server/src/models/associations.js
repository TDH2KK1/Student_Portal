// ============================================================================
// IMPORT TẤT CẢ CÁC MODELS
// ============================================================================
const Role = require('./role.model');
const Department = require('./departments.model');
const Major = require('./majors.model');
const Course = require('./courses.model');
const User = require('./users.model');
const Class = require('./class.model');
const OpenCourse = require('./openCourse.model');
const StudentOpenCourses = require('./studentOpenCourses.model');
const ClassSchedules = require('./classSchedules.model');
const Schedule = require('./schedule.model');
const ApiKey = require('./apiKey.model');
const Attendance = require('./attendance.model');

// ============================================================================
// ĐỊNH NGHĨA CÁC MỐI QUAN HỆ GIỮA CÁC BẢNG (THEO SƠ ĐỒ DATABASE)
// ============================================================================

// ============ 1. ROLE (VAI TRÒ) ============
// Role (1) -> Users (n)
Role.hasMany(User, {
    foreignKey: 'roleId',
    as: 'users',
    onDelete: 'RESTRICT', // Không cho xóa role nếu còn user
});
User.belongsTo(Role, {
    foreignKey: 'roleId',
    as: 'role',
});

// ============ 2. DEPARTMENT (KHOA) ============
// Department (1) -> Majors (n)
Department.hasMany(Major, {
    foreignKey: 'departmentId',
    as: 'majors',
    onDelete: 'CASCADE',
});
Major.belongsTo(Department, {
    foreignKey: 'departmentId',
    as: 'department',
});

// Department (1) -> Courses (n)
Department.hasMany(Course, {
    foreignKey: 'departmentId',
    as: 'courses',
    onDelete: 'CASCADE',
});
Course.belongsTo(Department, {
    foreignKey: 'departmentId',
    as: 'department',
});

// Department (1) -> Users (n)
Department.hasMany(User, {
    foreignKey: 'departmentId',
    as: 'users',
    onDelete: 'SET NULL',
});
User.belongsTo(Department, {
    foreignKey: 'departmentId',
    as: 'department',
});

// Department (1) -> Classes (n) - qua facultyId
Department.hasMany(Class, {
    foreignKey: 'facultyId',
    as: 'classes',
    onDelete: 'CASCADE',
});
Class.belongsTo(Department, {
    foreignKey: 'facultyId',
    as: 'faculty',
});

// Department (1) -> OpenCourses (n)
Department.hasMany(OpenCourse, {
    foreignKey: 'departmentId',
    as: 'openCourses',
    onDelete: 'CASCADE',
});
OpenCourse.belongsTo(Department, {
    foreignKey: 'departmentId',
    as: 'department',
});

// ============ 3. MAJOR (NGÀNH HỌC) ============
// Major (1) -> Courses (n)
Major.hasMany(Course, {
    foreignKey: 'majorId',
    as: 'courses',
    onDelete: 'CASCADE',
});
Course.belongsTo(Major, {
    foreignKey: 'majorId',
    as: 'major',
});

// Major (1) -> Users (n)
Major.hasMany(User, {
    foreignKey: 'majorId',
    as: 'users',
    onDelete: 'SET NULL',
});
User.belongsTo(Major, {
    foreignKey: 'majorId',
    as: 'major',
});

// Major (1) -> OpenCourses (n)
Major.hasMany(OpenCourse, {
    foreignKey: 'majorId',
    as: 'openCourses',
    onDelete: 'CASCADE',
});
OpenCourse.belongsTo(Major, {
    foreignKey: 'majorId',
    as: 'major',
});

// ============ 4. COURSE (MÔN HỌC) ============
// Course (1) -> OpenCourses (n)
Course.hasMany(OpenCourse, {
    foreignKey: 'courseId',
    as: 'openCourses',
    onDelete: 'CASCADE',
});
OpenCourse.belongsTo(Course, {
    foreignKey: 'courseId',
    as: 'course',
});

// ============ 5. USER (NGƯỜI DÙNG) ============
// User (Teacher) (1) -> Classes (n) - Giáo viên chủ nhiệm lớp qua teacherId
// ⚠️ CIRCULAR DEPENDENCY với Class -> User (classId) nên dùng constraints: false
User.hasMany(Class, {
    foreignKey: 'teacherId',
    as: 'managedClasses',
    onDelete: 'RESTRICT',
    constraints: false,
});
Class.belongsTo(User, {
    foreignKey: 'teacherId',
    as: 'teacher',
    constraints: false,
});

// Class (1) -> Users (n) - Sinh viên thuộc lớp qua classId
// ⚠️ CIRCULAR DEPENDENCY với User -> Class (teacherId) nên dùng constraints: false
Class.hasMany(User, {
    foreignKey: 'classId',
    as: 'students',
    onDelete: 'SET NULL',
    constraints: false,
});
User.belongsTo(Class, {
    foreignKey: 'classId',
    as: 'class',
    constraints: false,
});

// User (Teacher) (1) -> OpenCourses (n) - Giáo viên dạy học phần qua teacherId
User.hasMany(OpenCourse, {
    foreignKey: 'teacherId',
    as: 'teachingCourses',
    onDelete: 'RESTRICT',
});
OpenCourse.belongsTo(User, {
    foreignKey: 'teacherId',
    as: 'teacher',
});

// User (Student) (1) -> StudentOpenCourses (n) - Sinh viên đăng ký học phần qua studentId
User.hasMany(StudentOpenCourses, {
    foreignKey: 'studentId',
    as: 'registeredCourses',
    onDelete: 'CASCADE',
});
StudentOpenCourses.belongsTo(User, {
    foreignKey: 'studentId',
    as: 'student',
});

// User (Teacher) (1) -> ClassSchedules (n) - Giáo viên dạy theo lịch qua teacherId
User.hasMany(ClassSchedules, {
    foreignKey: 'teacherId',
    as: 'classSchedules',
    onDelete: 'RESTRICT',
});
ClassSchedules.belongsTo(User, {
    foreignKey: 'teacherId',
    as: 'teacher',
});

// User (1) -> ApiKeys (n)
User.hasMany(ApiKey, {
    foreignKey: 'userId',
    as: 'apiKeys',
    onDelete: 'CASCADE',
});
ApiKey.belongsTo(User, {
    foreignKey: 'userId',
    as: 'user',
});

// ============ 6. OPENCOURSE (HỌC PHẦN MỞ) ============
// OpenCourse (1) -> StudentOpenCourses (n) - Học phần có nhiều sinh viên đăng ký
OpenCourse.hasMany(StudentOpenCourses, {
    foreignKey: 'openCourseId',
    as: 'students',
    onDelete: 'CASCADE',
});
StudentOpenCourses.belongsTo(OpenCourse, {
    foreignKey: 'openCourseId',
    as: 'openCourse',
});

// OpenCourse (1) -> ClassSchedules (n) - Học phần có nhiều lịch học
OpenCourse.hasMany(ClassSchedules, {
    foreignKey: 'openCourseId',
    as: 'schedules',
    onDelete: 'CASCADE',
});
ClassSchedules.belongsTo(OpenCourse, {
    foreignKey: 'openCourseId',
    as: 'openCourse',
});

// ============ 7. SCHEDULE (Bảng mới nếu có) ============
// User (Teacher) (1) -> Schedule (n)
User.hasMany(Schedule, {
    foreignKey: 'teacherId',
    as: 'teachingSchedules',
    onDelete: 'RESTRICT',
});
Schedule.belongsTo(User, {
    foreignKey: 'teacherId',
    as: 'teacher',
});

// OpenCourse (1) -> Schedule (n)
OpenCourse.hasMany(Schedule, {
    foreignKey: 'openCourseId',
    as: 'courseSchedules',
    onDelete: 'CASCADE',
});
Schedule.belongsTo(OpenCourse, {
    foreignKey: 'openCourseId',
    as: 'openCourse',
});

// ============ 8. ATTENDANCE (ĐIỂM DANH) ============
// StudentOpenCourses (1) -> Attendance (n) - Một sinh viên đăng ký môn có nhiều bản ghi điểm danh
StudentOpenCourses.hasMany(Attendance, {
    foreignKey: 'studentOpenCourseId',
    as: 'attendanceRecords',
    onDelete: 'CASCADE',
});
Attendance.belongsTo(StudentOpenCourses, {
    foreignKey: 'studentOpenCourseId',
    as: 'studentOpenCourse',
});

// ============================================================================
// EXPORT TẤT CẢ MODELS ĐỂ SỬ DỤNG TRONG TOÀN BỘ DỰ ÁN
// ============================================================================
module.exports = {
    Role,
    Department,
    Major,
    Course,
    User,
    Class,
    OpenCourse,
    StudentOpenCourses,
    ClassSchedules,
    Schedule,
    ApiKey,
    Attendance,
};
