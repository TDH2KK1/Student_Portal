const classModel = require('../models/class.model');
const userModel = require('../models/users.model');
const departmentModel = require('../models/departments.model');
const scheduleModel = require('../models/schedule.model');
const openCourseModel = require('../models/openCourse.model');
const courseModel = require('../models/courses.model');
const modelRole = require('../models/role.model');
const { NotFoundError, BadRequestError } = require('../core/error.response');

class StaffService {
    // ============================================================================
    // CLASS MANAGEMENT (CHỈ THÊM VÀ CẬP NHẬT)
    // ============================================================================

    /**
     * Tạo lớp mới
     */
    async createClass(classData) {
        const { classCode, className, facultyId, teacherId } = classData;

        // Kiểm tra mã lớp đã tồn tại chưa
        const existingClass = await classModel.findOne({ where: { classCode } });
        if (existingClass) {
            throw new BadRequestError('Mã lớp đã tồn tại');
        }

        // Kiểm tra giáo viên có tồn tại không
        if (teacherId) {
            const teacher = await userModel.findByPk(teacherId);
            if (!teacher) {
                throw new NotFoundError('Giáo viên không tồn tại');
            }
        }

        // Kiểm tra khoa có tồn tại không
        if (facultyId) {
            const faculty = await departmentModel.findByPk(facultyId);
            if (!faculty) {
                throw new NotFoundError('Khoa không tồn tại');
            }
        }

        const newClass = await classModel.create({
            classCode,
            className,
            facultyId,
            teacherId,
        });

        return newClass;
    }

    /**
     * Cập nhật thông tin lớp
     */
    async updateClass(classId, updateData) {
        const { classCode, className, facultyId, teacherId } = updateData;

        // Tìm lớp cần cập nhật
        const classToUpdate = await classModel.findByPk(classId);
        if (!classToUpdate) {
            throw new NotFoundError('Lớp không tồn tại');
        }

        // Kiểm tra mã lớp mới có trùng với lớp khác không
        if (classCode && classCode !== classToUpdate.classCode) {
            const existingClass = await classModel.findOne({ where: { classCode } });
            if (existingClass) {
                throw new BadRequestError('Mã lớp đã tồn tại');
            }
        }

        // Kiểm tra giáo viên có tồn tại không
        if (teacherId) {
            const teacher = await userModel.findByPk(teacherId);
            if (!teacher) {
                throw new NotFoundError('Giáo viên không tồn tại');
            }
        }

        // Kiểm tra khoa có tồn tại không
        if (facultyId) {
            const faculty = await departmentModel.findByPk(facultyId);
            if (!faculty) {
                throw new NotFoundError('Khoa không tồn tại');
            }
        }

        // Cập nhật lớp
        await classToUpdate.update({
            classCode: classCode || classToUpdate.classCode,
            className: className || classToUpdate.className,
            facultyId: facultyId || classToUpdate.facultyId,
            teacherId: teacherId || classToUpdate.teacherId,
        });

        return classToUpdate;
    }

    /**
     * Lấy danh sách tất cả lớp
     */
    async getClasses() {
        const idTeacher = await modelRole.findOne({ where: { name: 'teacher' } });
        const classes = await classModel.findAll({
            order: [['createdAt', 'ASC']],
        });
        const teachers = await userModel.findAll({ where: { roleId: idTeacher.id } });
        const departments = await departmentModel.findAll();

        const classesWithDetails = await Promise.all(
            classes.map(async (classData) => {
                const teacher = teachers.find((t) => t.id === classData.teacherId);
                const department = departments.find((d) => d.id === classData.facultyId);

                // Đếm số sinh viên trong lớp
                const studentCount = await userModel.count({ where: { classId: classData.id } });

                return {
                    ...classData.dataValues,
                    teacherName: teacher ? teacher.fullName : null,
                    departmentName: department ? department.departmentName : null,
                    studentCount: studentCount,
                };
            }),
        );

        return classesWithDetails;
    }

    // ============================================================================
    // SCHEDULE MANAGEMENT (CHỈ THÊM VÀ CẬP NHẬT)
    // ============================================================================

    /**
     * Tạo lịch học mới
     */
    async createSchedule(scheduleData) {
        const { openCourseId, teacherId, dayOfWeek, startTime, endTime, room, startDate, endDate, status } =
            scheduleData;

        // Kiểm tra học phần có tồn tại không
        const openCourse = await openCourseModel.findByPk(openCourseId);
        if (!openCourse) {
            throw new NotFoundError('Học phần không tồn tại');
        }

        // Kiểm tra giáo viên có tồn tại không
        const teacher = await userModel.findByPk(teacherId);
        if (!teacher) {
            throw new NotFoundError('Giáo viên không tồn tại');
        }

        // Kiểm tra xung đột lịch học
        const conflictSchedule = await scheduleModel.findOne({
            where: {
                dayOfWeek,
                room,
                status: 'active',
            },
        });

        if (conflictSchedule) {
            // Kiểm tra xem giờ học có trùng không
            const newStart = new Date(`2000-01-01 ${startTime}`);
            const newEnd = new Date(`2000-01-01 ${endTime}`);
            const existingStart = new Date(`2000-01-01 ${conflictSchedule.startTime}`);
            const existingEnd = new Date(`2000-01-01 ${conflictSchedule.endTime}`);

            if (
                (newStart >= existingStart && newStart < existingEnd) ||
                (newEnd > existingStart && newEnd <= existingEnd) ||
                (newStart <= existingStart && newEnd >= existingEnd)
            ) {
                throw new BadRequestError('Phòng học đã được sử dụng trong khung giờ này');
            }
        }

        const newSchedule = await scheduleModel.create({
            openCourseId,
            teacherId,
            dayOfWeek,
            startTime,
            endTime,
            room,
            startDate,
            endDate,
            status: status || 'active',
        });

        return newSchedule;
    }

    /**
     * Cập nhật lịch học
     */
    async updateSchedule(scheduleId, updateData) {
        const { openCourseId, teacherId, dayOfWeek, startTime, endTime, room, startDate, endDate, status } = updateData;

        // Tìm lịch học cần cập nhật
        const scheduleToUpdate = await scheduleModel.findByPk(scheduleId);
        if (!scheduleToUpdate) {
            throw new NotFoundError('Lịch học không tồn tại');
        }

        // Kiểm tra học phần có tồn tại không
        if (openCourseId) {
            const openCourse = await openCourseModel.findByPk(openCourseId);
            if (!openCourse) {
                throw new NotFoundError('Học phần không tồn tại');
            }
        }

        // Kiểm tra giáo viên có tồn tại không
        if (teacherId) {
            const teacher = await userModel.findByPk(teacherId);
            if (!teacher) {
                throw new NotFoundError('Giáo viên không tồn tại');
            }
        }

        // Cập nhật lịch học
        await scheduleToUpdate.update({
            openCourseId: openCourseId || scheduleToUpdate.openCourseId,
            teacherId: teacherId || scheduleToUpdate.teacherId,
            dayOfWeek: dayOfWeek || scheduleToUpdate.dayOfWeek,
            startTime: startTime || scheduleToUpdate.startTime,
            endTime: endTime || scheduleToUpdate.endTime,
            room: room || scheduleToUpdate.room,
            startDate: startDate || scheduleToUpdate.startDate,
            endDate: endDate || scheduleToUpdate.endDate,
            status: status || scheduleToUpdate.status,
        });

        return scheduleToUpdate;
    }

    /**
     * Lấy danh sách tất cả lịch học
     */
    async getSchedules() {
        const schedules = await scheduleModel.findAll({
            include: [
                {
                    model: openCourseModel,
                    as: 'openCourse',
                    include: [
                        {
                            model: courseModel,
                            as: 'course',
                            attributes: ['id', 'courseCode', 'courseName'],
                        },
                    ],
                },
                {
                    model: userModel,
                    as: 'teacher',
                    attributes: ['id', 'fullName', 'email'],
                },
            ],
            order: [
                ['dayOfWeek', 'ASC'],
                ['startTime', 'ASC'],
            ],
        });

        // Format data để frontend dễ sử dụng
        const formattedSchedules = schedules.map((schedule) => {
            const scheduleData = schedule.dataValues || schedule;
            const openCourse = scheduleData.openCourse?.dataValues || scheduleData.openCourse;
            const course = openCourse?.course?.dataValues || openCourse?.course;
            const teacher = scheduleData.teacher?.dataValues || scheduleData.teacher;

            return {
                id: scheduleData.id,
                openCourseId: scheduleData.openCourseId,
                teacherId: scheduleData.teacherId,
                dayOfWeek: scheduleData.dayOfWeek,
                startTime: scheduleData.startTime,
                endTime: scheduleData.endTime,
                room: scheduleData.room,
                startDate: scheduleData.startDate,
                endDate: scheduleData.endDate,
                status: scheduleData.status,
                createdAt: scheduleData.createdAt,
                updatedAt: scheduleData.updatedAt,
                // Thông tin học phần
                courseName: course?.courseName || 'N/A',
                courseCode: course?.courseCode || 'N/A',
                // Thông tin giảng viên
                teacherName: teacher?.fullName || 'N/A',
                teacherEmail: teacher?.email || '',
            };
        });

        return formattedSchedules;
    }

    // ============================================================================
    // STUDENT MANAGEMENT (CHỈ THÊM VÀ CẬP NHẬT)
    // ============================================================================

    /**
     * Tạo sinh viên mới
     */
    async createStudent(studentData) {
        const {
            fullName,
            email,
            password,
            phone,
            address,
            birthDay,
            departmentId,
            majorId,
            classId,
            studentCode,
            startDate,
            endDate,
            status,
        } = studentData;

        // Kiểm tra email đã tồn tại chưa
        const existingUser = await userModel.findOne({ where: { email } });
        if (existingUser) {
            throw new BadRequestError('Email đã tồn tại');
        }

        // Kiểm tra mã sinh viên đã tồn tại chưa
        if (studentCode) {
            const existingStudent = await userModel.findOne({ where: { studentCode } });
            if (existingStudent) {
                throw new BadRequestError('Mã sinh viên đã tồn tại');
            }
        }

        // Lấy roleId của student
        const studentRole = await modelRole.findOne({ where: { name: 'student' } });
        if (!studentRole) {
            throw new NotFoundError('Role student không tồn tại');
        }

        const newStudent = await userModel.create({
            fullName,
            email,
            password,
            phone,
            address,
            birthDay,
            departmentId,
            majorId,
            classId,
            studentCode,
            startDate,
            endDate,
            roleId: studentRole.id,
            status,
        });

        return newStudent;
    }

    /**
     * Cập nhật thông tin sinh viên
     */
    async updateStudent(studentId, updateData) {
        const {
            fullName,
            email,
            phone,
            address,
            birthDay,
            departmentId,
            majorId,
            classId,
            studentCode,
            startDate,
            endDate,
            status,
        } = updateData;

        // Tìm sinh viên cần cập nhật
        const studentToUpdate = await userModel.findByPk(studentId);
        if (!studentToUpdate) {
            throw new NotFoundError('Sinh viên không tồn tại');
        }

        // Kiểm tra email mới có trùng với user khác không
        if (email && email !== studentToUpdate.email) {
            const existingUser = await userModel.findOne({ where: { email } });
            if (existingUser) {
                throw new BadRequestError('Email đã tồn tại');
            }
        }

        // Kiểm tra mã sinh viên mới có trùng với sinh viên khác không
        if (studentCode && studentCode !== studentToUpdate.studentCode) {
            const existingStudent = await userModel.findOne({ where: { studentCode } });
            if (existingStudent) {
                throw new BadRequestError('Mã sinh viên đã tồn tại');
            }
        }

        // Cập nhật sinh viên
        await studentToUpdate.update({
            fullName: fullName || studentToUpdate.fullName,
            email: email || studentToUpdate.email,
            phone: phone || studentToUpdate.phone,
            address: address || studentToUpdate.address,
            birthDay: birthDay || studentToUpdate.birthDay,
            departmentId: departmentId || studentToUpdate.departmentId,
            majorId: majorId || studentToUpdate.majorId,
            classId: classId || studentToUpdate.classId,
            studentCode: studentCode || studentToUpdate.studentCode,
            startDate: startDate || studentToUpdate.startDate,
            endDate: endDate || studentToUpdate.endDate,
            status: status || studentToUpdate.status,
        });

        return studentToUpdate;
    }

    /**
     * Lấy danh sách sinh viên
     */
    async getStudents() {
        const studentRole = await modelRole.findOne({ where: { name: 'student' } });
        if (!studentRole) {
            throw new NotFoundError('Role student không tồn tại');
        }
        const students = await userModel.findAll({
            where: { roleId: studentRole.id },
            include: [
                {
                    model: departmentModel,
                    as: 'department',
                    attributes: ['id', 'departmentName'],
                },
                {
                    model: classModel,
                    as: 'class',
                    attributes: ['id', 'className', 'classCode'],
                },
            ],
            attributes: { exclude: ['password'] },
            order: [['createdAt', 'ASC']],
        });

        return students;
    }
}

module.exports = new StaffService();
