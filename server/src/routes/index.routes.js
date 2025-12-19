const userRoutes = require('./users.routes');
const departmentsRoutes = require('./departments.routes');
const majorsRoutes = require('./majors.routes');
const coursesRoutes = require('./courses.routes');
const classRoutes = require('./class.routes');
const openCourseRoutes = require('./openCourse.routes');
const studentOpenCoursesRoutes = require('./studentOpenCourses.routes');
const scheduleRoutes = require('./schedule.routes');
const teacherRoutes = require('./teacher.routes');
const roleRoutes = require('./role.routes');
const staffRoutes = require('./staff.routes');
const attendanceRoutes = require('./attendance.routes');
const statisticsRoutes = require('./statistics.routes');

function routes(app) {
    app.use('/api/users', userRoutes);
    app.use('/api/departments', departmentsRoutes);
    app.use('/api/majors', majorsRoutes);
    app.use('/api/courses', coursesRoutes);
    app.use('/api/classes', classRoutes);
    app.use('/api/open-courses', openCourseRoutes);
    app.use('/api/student-open-courses', studentOpenCoursesRoutes);
    app.use('/api/schedules', scheduleRoutes);
    app.use('/api/teacher', teacherRoutes);
    app.use('/api/roles', roleRoutes);
    app.use('/api/staff', staffRoutes);
    app.use('/api/attendance', attendanceRoutes);
    app.use('/api/statistics', statisticsRoutes);
}

module.exports = routes;
