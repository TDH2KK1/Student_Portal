const classModel = require('../models/class.model');
const userModel = require('../models/users.model');
const departmentModel = require('../models/departments.model');
const modelRole = require('../models/role.model');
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
        const idTeacher = await modelRole.findOne({ where: { name: 'teacher' } });
        const classes = await classModel.findAll();
        const teachers = await userModel.findAll({ where: { roleId: idTeacher.id } });
        const departments = await departmentModel.findAll();

        // Dùng Promise.all vì bên trong map có async
        const classesWithTeacherAndDepartment = await Promise.all(
            classes.map(async (classData) => {
                const teacher = teachers.find((t) => t.id === classData.teacherId);
                const department = departments.find((d) => d.id === classData.facultyId);
                const studentCount = await userModel.count({ where: { classId: classData.id } });

                return {
                    ...classData.dataValues, // Lấy dataValues để tránh metadata của Sequelize
                    teacherName: teacher ? teacher.fullName : null,
                    departmentName: department ? department.departmentName : null,
                    studentCount,
                };
            }),
        );

        return classesWithTeacherAndDepartment;
    }

    async updateClass(id, classCode, className, facultyId, teacherId) {
        const classData = await classModel.update(
            {
                classCode,
                className,
                facultyId,
                teacherId,
            },
            { where: { id } },
        );
        return classData;
    }

    async deleteClass(id) {
        const classData = await classModel.destroy({ where: { id } });
        return classData;
    }
}

module.exports = new ClassService();
