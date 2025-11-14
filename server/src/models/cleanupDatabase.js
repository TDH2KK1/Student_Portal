const { connect } = require('../config/connectDB');

const cleanupDatabase = async () => {
    try {
        console.log('🔄 Bắt đầu dọn dẹp dữ liệu không hợp lệ...\n');

        // 1. Xóa các bản ghi trong studentOpenCourses có openCourseId không tồn tại
        const [deletedStudentCourses] = await connect.query(`
            DELETE FROM studentOpenCourses 
            WHERE openCourseId NOT IN (SELECT id FROM openCourses)
        `);
        console.log(
            `✅ Đã xóa ${deletedStudentCourses.affectedRows || 0} bản ghi không hợp lệ trong studentOpenCourses`,
        );

        // 2. Xóa các bản ghi trong classSchedules có openCourseId không tồn tại
        const [deletedSchedules] = await connect.query(`
            DELETE FROM classSchedules 
            WHERE openCourseId NOT IN (SELECT id FROM openCourses)
        `);
        console.log(`✅ Đã xóa ${deletedSchedules.affectedRows || 0} bản ghi không hợp lệ trong classSchedules`);

        // 3. Xóa các bản ghi trong classSchedules có teacherId không tồn tại
        const [deletedSchedulesByTeacher] = await connect.query(`
            DELETE FROM classSchedules 
            WHERE teacherId NOT IN (SELECT id FROM users)
        `);
        console.log(
            `✅ Đã xóa ${
                deletedSchedulesByTeacher.affectedRows || 0
            } bản ghi không hợp lệ trong classSchedules (teacherId)`,
        );

        // 4. Xóa các bản ghi trong studentOpenCourses có studentId không tồn tại
        const [deletedByStudent] = await connect.query(`
            DELETE FROM studentOpenCourses 
            WHERE studentId NOT IN (SELECT id FROM users)
        `);
        console.log(
            `✅ Đã xóa ${deletedByStudent.affectedRows || 0} bản ghi không hợp lệ trong studentOpenCourses (studentId)`,
        );

        // 5. Xóa các bản ghi trong openCourses có courseId không tồn tại
        const [deletedOpenCourses] = await connect.query(`
            DELETE FROM openCourses 
            WHERE courseId NOT IN (SELECT id FROM courses)
        `);
        console.log(
            `✅ Đã xóa ${deletedOpenCourses.affectedRows || 0} bản ghi không hợp lệ trong openCourses (courseId)`,
        );

        // 6. Xóa các bản ghi trong openCourses có teacherId không tồn tại
        const [deletedOpenCoursesByTeacher] = await connect.query(`
            DELETE FROM openCourses 
            WHERE teacherId NOT IN (SELECT id FROM users)
        `);
        console.log(
            `✅ Đã xóa ${
                deletedOpenCoursesByTeacher.affectedRows || 0
            } bản ghi không hợp lệ trong openCourses (teacherId)`,
        );

        // 7. Xóa các bản ghi trong classes có teacherId không tồn tại
        const [deletedClasses] = await connect.query(`
            DELETE FROM classes 
            WHERE teacherId NOT IN (SELECT id FROM users)
        `);
        console.log(`✅ Đã xóa ${deletedClasses.affectedRows || 0} bản ghi không hợp lệ trong classes (teacherId)`);

        console.log('\n✅ Hoàn thành dọn dẹp dữ liệu!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Lỗi khi dọn dẹp database:', error);
        process.exit(1);
    }
};

cleanupDatabase();











