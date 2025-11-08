const scheduleModel = require('../models/schedule.model');
const openCourseModel = require('../models/openCourse.model');
const usersModel = require('../models/users.model');
const coursesModel = require('../models/courses.model');
const { BadRequestError, NotFoundError } = require('../core/error.response');
const { Op } = require('sequelize');

class ScheduleService {
    // Get all schedules with related data
    static getAllSchedules = async () => {
        const schedules = await scheduleModel.findAll({
            include: [
                {
                    model: openCourseModel,
                    as: 'openCourse',
                    include: [
                        {
                            model: coursesModel,
                            as: 'course',
                            attributes: ['id', 'courseCode', 'courseName'],
                        },
                    ],
                },
                {
                    model: usersModel,
                    as: 'teacher',
                    attributes: ['id', 'fullName', 'email'],
                },
            ],
            order: [
                ['dayOfWeek', 'ASC'],
                ['startTime', 'ASC'],
            ],
        });

        // Format response
        return schedules.map((schedule) => ({
            id: schedule.id,
            openCourseId: schedule.openCourseId,
            teacherId: schedule.teacherId,
            courseName: schedule.openCourse?.course?.courseName || 'N/A',
            courseCode: schedule.openCourse?.course?.courseCode || 'N/A',
            teacherName: schedule.teacher?.fullName || 'N/A',
            room: schedule.room,
            dayOfWeek: schedule.dayOfWeek,
            startTime: schedule.startTime,
            endTime: schedule.endTime,
            startDate: schedule.startDate,
            endDate: schedule.endDate,
            status: schedule.status,
            createdAt: schedule.createdAt,
            updatedAt: schedule.updatedAt,
        }));
    };

    // Get schedule by ID
    static getScheduleById = async (id) => {
        const schedule = await scheduleModel.findByPk(id, {
            include: [
                {
                    model: openCourseModel,
                    as: 'openCourse',
                    include: [
                        {
                            model: coursesModel,
                            as: 'course',
                        },
                    ],
                },
                {
                    model: usersModel,
                    as: 'teacher',
                    attributes: ['id', 'fullName', 'email'],
                },
            ],
        });

        if (!schedule) {
            throw new NotFoundError('Không tìm thấy lịch học');
        }

        return schedule;
    };

    // Get schedules by teacher
    static getSchedulesByTeacher = async (teacherId) => {
        const schedules = await scheduleModel.findAll({
            where: { teacherId },
            include: [
                {
                    model: openCourseModel,
                    as: 'openCourse',
                    include: [
                        {
                            model: coursesModel,
                            as: 'course',
                        },
                    ],
                },
            ],
            order: [
                ['dayOfWeek', 'ASC'],
                ['startTime', 'ASC'],
            ],
        });

        return schedules;
    };

    // Get schedules by open course
    static getSchedulesByOpenCourse = async (openCourseId) => {
        const schedules = await scheduleModel.findAll({
            where: { openCourseId },
            include: [
                {
                    model: usersModel,
                    as: 'teacher',
                    attributes: ['id', 'fullName', 'email'],
                },
            ],
            order: [
                ['dayOfWeek', 'ASC'],
                ['startTime', 'ASC'],
            ],
        });

        return schedules;
    };

    // Create schedule
    static createSchedule = async (data) => {
        const {
            courseId,
            openCourseId,
            teacherId,
            room,
            dayOfWeek,
            startTime,
            endTime,
            startDate,
            endDate,
            status,
            semester,
            maxStudents,
        } = data;

        // Nếu có courseId (tạo từ môn học), tìm hoặc tạo openCourse
        let finalOpenCourseId = openCourseId;

        if (courseId && !openCourseId) {
            // Validate course exists
            const course = await coursesModel.findByPk(courseId);
            if (!course) {
                throw new NotFoundError('Không tìm thấy môn học');
            }

            // Validate teacher exists
            const teacher = await usersModel.findOne({
                where: { id: teacherId, role: 'teacher' },
            });
            if (!teacher) {
                throw new NotFoundError('Không tìm thấy giảng viên');
            }

            // Tìm openCourse đã tồn tại với course và teacher này
            let openCourse = await openCourseModel.findOne({
                where: {
                    courseId,
                    teacherId,
                    semester: semester || 1,
                    status: 'active',
                },
            });

            // Nếu chưa có, tạo mới openCourse
            if (!openCourse) {
                openCourse = await openCourseModel.create({
                    courseId,
                    departmentId: course.departmentId,
                    majorId: course.majorId,
                    teacherId,
                    semester: semester || 1,
                    maxStudents: maxStudents || 50,
                    startDate: startDate,
                    endDate: endDate,
                    status: 'active',
                });
                console.log('✓ Đã tạo học phần mở mới:', openCourse.id);
            }

            finalOpenCourseId = openCourse.id;
        } else if (openCourseId) {
            // Validate open course exists (nếu truyền trực tiếp openCourseId)
            const openCourse = await openCourseModel.findByPk(openCourseId);
            if (!openCourse) {
                throw new NotFoundError('Không tìm thấy học phần mở');
            }

            // Validate teacher exists
            const teacher = await usersModel.findOne({
                where: { id: teacherId, role: 'teacher' },
            });
            if (!teacher) {
                throw new NotFoundError('Không tìm thấy giảng viên');
            }
        } else {
            throw new BadRequestError('Phải cung cấp courseId hoặc openCourseId');
        }

        // Check for conflicts
        const conflicts = await this.checkConflicts({
            teacherId,
            room,
            dayOfWeek,
            startTime,
            endTime,
            startDate,
            endDate,
        });

        if (conflicts.hasConflict) {
            throw new BadRequestError(`Xung đột lịch học: ${conflicts.conflicts.map((c) => c.message).join(', ')}`);
        }

        // Create schedule
        const schedule = await scheduleModel.create({
            openCourseId: finalOpenCourseId,
            teacherId,
            room,
            dayOfWeek,
            startTime,
            endTime,
            startDate,
            endDate,
            status: status || 'active',
        });

        return schedule;
    };

    // Update schedule
    static updateSchedule = async (id, data) => {
        const schedule = await scheduleModel.findByPk(id);
        if (!schedule) {
            throw new NotFoundError('Không tìm thấy lịch học');
        }

        // If time/date changed, check for conflicts
        if (data.dayOfWeek || data.startTime || data.endTime || data.startDate || data.endDate) {
            const conflicts = await this.checkConflicts({
                teacherId: data.teacherId || schedule.teacherId,
                room: data.room || schedule.room,
                dayOfWeek: data.dayOfWeek || schedule.dayOfWeek,
                startTime: data.startTime || schedule.startTime,
                endTime: data.endTime || schedule.endTime,
                startDate: data.startDate || schedule.startDate,
                endDate: data.endDate || schedule.endDate,
                excludeId: id, // Exclude current schedule from conflict check
            });

            if (conflicts.hasConflict) {
                throw new BadRequestError(`Xung đột lịch học: ${conflicts.conflicts.map((c) => c.message).join(', ')}`);
            }
        }

        await schedule.update(data);
        return schedule;
    };

    // Delete schedule
    static deleteSchedule = async (id) => {
        const schedule = await scheduleModel.findByPk(id);
        if (!schedule) {
            throw new NotFoundError('Không tìm thấy lịch học');
        }

        await schedule.destroy();
        return { message: 'Xóa lịch học thành công' };
    };

    // Bulk create schedules
    static bulkCreateSchedules = async (schedulesData) => {
        const createdSchedules = [];
        const errors = [];

        for (let i = 0; i < schedulesData.length; i++) {
            try {
                const schedule = await this.createSchedule(schedulesData[i]);
                createdSchedules.push(schedule);
            } catch (error) {
                errors.push({
                    index: i,
                    data: schedulesData[i],
                    error: error.message,
                });
            }
        }

        return {
            success: createdSchedules.length,
            failed: errors.length,
            createdSchedules,
            errors,
        };
    };

    // Check schedule conflicts
    static checkConflicts = async (data) => {
        const { teacherId, room, dayOfWeek, startTime, endTime, startDate, endDate, excludeId } = data;

        const conflicts = [];

        // Build where clause
        const whereClause = {
            dayOfWeek,
            status: 'active',
            [Op.or]: [
                {
                    // Check if date ranges overlap
                    [Op.and]: [{ startDate: { [Op.lte]: endDate } }, { endDate: { [Op.gte]: startDate } }],
                },
            ],
        };

        if (excludeId) {
            whereClause.id = { [Op.ne]: excludeId };
        }

        // Check teacher conflicts
        const teacherSchedules = await scheduleModel.findAll({
            where: {
                ...whereClause,
                teacherId,
            },
        });

        for (const schedule of teacherSchedules) {
            if (this.isTimeOverlap(startTime, endTime, schedule.startTime, schedule.endTime)) {
                conflicts.push({
                    type: 'teacher',
                    message: `Giảng viên đã có lịch vào ${dayOfWeek} ${schedule.startTime}-${schedule.endTime}`,
                    schedule,
                });
            }
        }

        // Check room conflicts
        const roomSchedules = await scheduleModel.findAll({
            where: {
                ...whereClause,
                room,
            },
        });

        for (const schedule of roomSchedules) {
            if (this.isTimeOverlap(startTime, endTime, schedule.startTime, schedule.endTime)) {
                conflicts.push({
                    type: 'room',
                    message: `Phòng ${room} đã được sử dụng vào ${dayOfWeek} ${schedule.startTime}-${schedule.endTime}`,
                    schedule,
                });
            }
        }

        return {
            hasConflict: conflicts.length > 0,
            conflicts,
        };
    };

    // Helper function to check time overlap
    static isTimeOverlap = (start1, end1, start2, end2) => {
        // Convert time strings to comparable format
        const s1 = start1.replace(/:/g, '');
        const e1 = end1.replace(/:/g, '');
        const s2 = start2.replace(/:/g, '');
        const e2 = end2.replace(/:/g, '');

        return s1 < e2 && e1 > s2;
    };
}

module.exports = ScheduleService;
