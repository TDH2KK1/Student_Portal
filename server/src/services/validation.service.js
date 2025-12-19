const modelDepartment = require('../models/departments.model');
const modelMajor = require('../models/majors.model');
const modelCourse = require('../models/courses.model');
const modelClass = require('../models/class.model');
const modelUser = require('../models/users.model');
const modelOpenCourse = require('../models/openCourse.model');
const modelRole = require('../models/role.model');

class ValidationService {
    /**
     * Kiểm tra dữ liệu liên quan của Khoa (Department)
     * Khoa có dữ liệu liên quan nếu:
     * - Có ngành học (majors) thuộc khoa
     * - Có lớp học (classes) thuộc khoa
     * - Có người dùng (users) thuộc khoa
     * - Có môn học (courses) thuộc khoa
     * - Có học phần mở (openCourses) thuộc khoa
     */
    async checkDepartmentRelations(departmentId) {
        const majorsCount = await modelMajor.count({ where: { departmentId } });
        const classesCount = await modelClass.count({ where: { facultyId: departmentId } });
        const usersCount = await modelUser.count({ where: { departmentId } });
        const coursesCount = await modelCourse.count({ where: { departmentId } });
        const openCoursesCount = await modelOpenCourse.count({ where: { departmentId } });

        const hasRelations =
            majorsCount > 0 || classesCount > 0 || usersCount > 0 || coursesCount > 0 || openCoursesCount > 0;

        return {
            canDelete: !hasRelations,
            relations: {
                majors: majorsCount,
                classes: classesCount,
                users: usersCount,
                courses: coursesCount,
                openCourses: openCoursesCount,
            },
            message: hasRelations
                ? `Không thể xóa khoa này vì có ${majorsCount} ngành học, ${classesCount} lớp học, ${usersCount} người dùng, ${coursesCount} môn học và ${openCoursesCount} học phần mở liên quan.`
                : 'Có thể xóa khoa này.',
        };
    }

    /**
     * Kiểm tra dữ liệu liên quan của Ngành học (Major)
     * Ngành có dữ liệu liên quan nếu:
     * - Có môn học (courses) thuộc ngành
     * - Có người dùng (users) thuộc ngành
     * - Có học phần mở (openCourses) thuộc ngành
     */
    async checkMajorRelations(majorId) {
        const coursesCount = await modelCourse.count({ where: { majorId } });
        const usersCount = await modelUser.count({ where: { majorId } });
        const openCoursesCount = await modelOpenCourse.count({ where: { majorId } });

        const hasRelations = coursesCount > 0 || usersCount > 0 || openCoursesCount > 0;

        return {
            canDelete: !hasRelations,
            relations: {
                courses: coursesCount,
                users: usersCount,
                openCourses: openCoursesCount,
            },
            message: hasRelations
                ? `Không thể xóa ngành học này vì có ${coursesCount} môn học, ${usersCount} người dùng và ${openCoursesCount} học phần mở liên quan.`
                : 'Có thể xóa ngành học này.',
        };
    }

    /**
     * Kiểm tra dữ liệu liên quan của Lớp học (Class)
     * Lớp có dữ liệu liên quan nếu:
     * - Có sinh viên (users với classId) thuộc lớp
     */
    async checkClassRelations(classId) {
        const studentsCount = await modelUser.count({ where: { classId } });

        const hasRelations = studentsCount > 0;

        return {
            canDelete: !hasRelations,
            relations: {
                students: studentsCount,
            },
            message: hasRelations
                ? `Không thể xóa lớp học này vì có ${studentsCount} sinh viên thuộc lớp.`
                : 'Có thể xóa lớp học này.',
        };
    }

    /**
     * Kiểm tra dữ liệu liên quan của Môn học (Course)
     * Môn học có dữ liệu liên quan nếu:
     * - Có học phần mở (openCourses) từ môn học
     */
    async checkCourseRelations(courseId) {
        const openCoursesCount = await modelOpenCourse.count({ where: { courseId } });

        const hasRelations = openCoursesCount > 0;

        return {
            canDelete: !hasRelations,
            relations: {
                openCourses: openCoursesCount,
            },
            message: hasRelations
                ? `Không thể xóa môn học này vì có ${openCoursesCount} học phần mở liên quan.`
                : 'Có thể xóa môn học này.',
        };
    }

    /**
     * Kiểm tra dữ liệu liên quan của Giáo viên (Teacher)
     * Giáo viên có dữ liệu liên quan nếu:
     * - Là chủ nhiệm lớp (classes với teacherId)
     * - Dạy học phần mở (openCourses với teacherId)
     */
    async checkTeacherRelations(teacherId) {
        const classesCount = await modelClass.count({ where: { teacherId } });
        const openCoursesCount = await modelOpenCourse.count({ where: { teacherId } });

        const hasRelations = classesCount > 0 || openCoursesCount > 0;

        return {
            canDelete: !hasRelations,
            relations: {
                classes: classesCount,
                openCourses: openCoursesCount,
            },
            message: hasRelations
                ? `Không thể xóa giáo viên này vì đang chủ nhiệm ${classesCount} lớp và dạy ${openCoursesCount} học phần mở.`
                : 'Có thể xóa giáo viên này.',
        };
    }

    /**
     * Lấy thông tin tất cả các quan hệ cho danh sách departments
     */
    async getDepartmentsWithRelations(departments) {
        return Promise.all(
            departments.map(async (dept) => {
                const relations = await this.checkDepartmentRelations(dept.id);
                return {
                    ...(dept.dataValues || dept),
                    ...relations,
                };
            }),
        );
    }

    /**
     * Lấy thông tin tất cả các quan hệ cho danh sách majors
     */
    async getMajorsWithRelations(majors) {
        return Promise.all(
            majors.map(async (major) => {
                const relations = await this.checkMajorRelations(major.id);
                return {
                    ...major,
                    ...relations,
                };
            }),
        );
    }

    /**
     * Lấy thông tin tất cả các quan hệ cho danh sách classes
     */
    async getClassesWithRelations(classes) {
        return Promise.all(
            classes.map(async (cls) => {
                const relations = await this.checkClassRelations(cls.id);
                return {
                    ...cls,
                    ...relations,
                };
            }),
        );
    }

    /**
     * Lấy thông tin tất cả các quan hệ cho danh sách courses
     */
    async getCoursesWithRelations(courses) {
        return Promise.all(
            courses.map(async (course) => {
                const relations = await this.checkCourseRelations(course.id);
                return {
                    ...course,
                    ...relations,
                };
            }),
        );
    }
}

module.exports = new ValidationService();
