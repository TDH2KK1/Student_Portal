const modelUser = require('../models/users.model');
const modelDepartment = require('../models/departments.model');
const modelMajor = require('../models/majors.model');
const modelClass = require('../models/class.model');
const modelCourse = require('../models/courses.model');
const modelOpenCourse = require('../models/openCourse.model');
const modelStudentOpenCourses = require('../models/studentOpenCourses.model');
const modelRole = require('../models/role.model');
const { Op } = require('sequelize');

class StatisticsService {
    /**
     * Get dashboard statistics overview
     */
    async getDashboardStats() {
        // Đếm tổng số người dùng (không tính tài khoản admin hệ thống)
        const adminRole = await modelRole.findOne({ where: { name: 'admin' } });
        const totalUsers = await modelUser.count({
            where: adminRole ? { roleId: { [Op.ne]: adminRole.id } } : {},
        });

        // Đếm tổng số khoa
        const totalDepartments = await modelDepartment.count();

        // Đếm tổng số lớp
        const totalClasses = await modelClass.count();

        // Đếm tổng số học phần đang mở (active)
        const totalOpenCourses = await modelOpenCourse.count({
            where: { status: 'active' },
        });

        // Đếm tổng số ngành học
        const totalMajors = await modelMajor.count();

        // Đếm tổng số môn học
        const totalCourses = await modelCourse.count();

        // Đếm số sinh viên (roleId = student)
        const studentRole = await modelRole.findOne({ where: { name: 'student' } });
        const totalStudents = studentRole ? await modelUser.count({ where: { roleId: studentRole.id } }) : 0;

        // Đếm số giảng viên (roleId = teacher)
        const teacherRole = await modelRole.findOne({ where: { name: 'teacher' } });
        const totalTeachers = teacherRole ? await modelUser.count({ where: { roleId: teacherRole.id } }) : 0;

        // Tính số đăng ký học phần
        const totalRegistrations = await modelStudentOpenCourses.count();

        return {
            totalUsers,
            totalDepartments,
            totalClasses,
            totalOpenCourses,
            totalMajors,
            totalCourses,
            totalStudents,
            totalTeachers,
            totalRegistrations,
        };
    }

    /**
     * Get top faculties with student and class counts
     */
    async getTopFaculties() {
        const departments = await modelDepartment.findAll({
            attributes: ['id', 'departmentName', 'departmentCode'],
        });

        const facultyStats = await Promise.all(
            departments.map(async (dept) => {
                // Đếm số sinh viên thuộc khoa này
                const studentRole = await modelRole.findOne({ where: { name: 'student' } });
                const studentCount = studentRole
                    ? await modelUser.count({
                          where: {
                              departmentId: dept.id,
                              roleId: studentRole.id,
                          },
                      })
                    : 0;

                // Đếm số lớp thuộc khoa này
                const classCount = await modelClass.count({
                    where: { facultyId: dept.id },
                });

                // Đếm số giảng viên thuộc khoa này
                const teacherRole = await modelRole.findOne({ where: { name: 'teacher' } });
                const teacherCount = teacherRole
                    ? await modelUser.count({
                          where: {
                              departmentId: dept.id,
                              roleId: teacherRole.id,
                          },
                      })
                    : 0;

                return {
                    id: dept.id,
                    name: dept.departmentName,
                    code: dept.departmentCode,
                    students: studentCount,
                    classes: classCount,
                    teachers: teacherCount,
                };
            }),
        );

        // Sắp xếp theo số sinh viên giảm dần và lấy top 5
        return facultyStats.sort((a, b) => b.students - a.students).slice(0, 5);
    }

    /**
     * Get recent activities (user registrations, course enrollments, etc.)
     */
    async getRecentActivities() {
        // Lấy các sinh viên đăng ký gần đây
        const recentRegistrations = await modelStudentOpenCourses.findAll({
            order: [['createdAt', 'DESC']],
            limit: 10,
            include: [
                {
                    model: modelUser,
                    as: 'student',
                    attributes: ['id', 'fullName', 'email'],
                },
                {
                    model: modelOpenCourse,
                    as: 'openCourse',
                    include: [
                        {
                            model: modelCourse,
                            as: 'course',
                            attributes: ['courseName', 'courseCode'],
                        },
                    ],
                },
            ],
        });

        const activities = recentRegistrations.map((reg) => ({
            id: reg.id,
            user: reg.student?.fullName || 'Unknown',
            action: 'đăng ký học phần',
            course: reg.openCourse?.course?.courseName || 'Unknown',
            time: reg.createdAt,
            type: 'register',
        }));

        // Lấy các người dùng mới tạo gần đây
        const recentUsers = await modelUser.findAll({
            order: [['createdAt', 'DESC']],
            limit: 5,
            attributes: ['id', 'fullName', 'createdAt'],
        });

        recentUsers.forEach((user) => {
            activities.push({
                id: user.id,
                user: user.fullName,
                action: 'tạo tài khoản mới',
                course: 'Hệ thống',
                time: user.createdAt,
                type: 'update',
            });
        });

        // Sắp xếp theo thời gian và lấy 5 hoạt động gần nhất
        return activities.sort((a, b) => new Date(b.time) - new Date(a.time)).slice(0, 5);
    }

    /**
     * Get course statistics by semester
     */
    async getCourseStatsBySemester() {
        const openCourses = await modelOpenCourse.findAll({
            attributes: ['semester'],
            group: ['semester'],
        });

        const semesterStats = await Promise.all(
            openCourses.map(async (oc) => {
                const count = await modelOpenCourse.count({
                    where: { semester: oc.semester },
                });

                const registrations = await modelStudentOpenCourses.count({
                    include: [
                        {
                            model: modelOpenCourse,
                            as: 'openCourse',
                            where: { semester: oc.semester },
                        },
                    ],
                });

                return {
                    semester: oc.semester,
                    courseCount: count,
                    registrations: registrations,
                };
            }),
        );

        return semesterStats;
    }

    /**
     * Get quick stats for dashboard
     */
    async getQuickStats() {
        // Tính tỷ lệ hoàn thành (giả định dựa trên điểm đã nhập)
        const totalRegistrations = await modelStudentOpenCourses.count();
        const completedRegistrations = await modelStudentOpenCourses.count({
            where: {
                totalScore: {
                    [Op.not]: null,
                },
            },
        });

        const completionRate =
            totalRegistrations > 0 ? ((completedRegistrations / totalRegistrations) * 100).toFixed(1) : 0;

        // Lấy học kỳ hiện tại (dựa trên ngày hiện tại)
        const currentDate = new Date();
        const currentMonth = currentDate.getMonth() + 1;
        const currentYear = currentDate.getFullYear();
        const currentSemester = currentMonth >= 8 ? `Học kỳ 1 - ${currentYear}` : `Học kỳ 2 - ${currentYear - 1}`;

        // Đếm số môn học đang mở
        const activeOpenCourses = await modelOpenCourse.count({
            where: { status: 'active' },
        });

        return {
            currentSemester,
            completionRate: `${completionRate}%`,
            activeCourses: activeOpenCourses,
        };
    }
}

module.exports = new StatisticsService();
