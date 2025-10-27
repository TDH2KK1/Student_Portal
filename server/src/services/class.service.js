const classModel = require('../models/class.model');
const userModel = require('../models/users.model');
const departmentModel = require('../models/departments.model');

class ClassService {
    async createClass(classCode, className, facultyId, teacherId) {
        const classData = await classModel.create({
            classCode,
            className,
            facultyId,
            teacherId,
        });
        return classData;
    }

    async getClasses() {
        const classes = await classModel.findAll();
        const teachers = await userModel.findAll({ where: { role: 'teacher' } });
        const departments = await departmentModel.findAll();

        // Dùng Promise.all vì bên trong map có async
        const classesWithTeacherAndDepartment = await Promise.all(
            classes.map(async (classData) => {
                const teacher = teachers.find((t) => t.id === classData.teacherId);
                const department = departments.find((d) => d.id === classData.facultyId);

                return {
                    ...classData.dataValues, // Lấy dataValues để tránh metadata của Sequelize
                    teacherName: teacher ? teacher.fullName : null,
                    departmentName: department ? department.departmentName : null,
                };
            }),
        );

        return classesWithTeacherAndDepartment;
    }
}

module.exports = new ClassService();
