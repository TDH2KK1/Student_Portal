const userRoutes = require('./users.routes');
const departmentsRoutes = require('./departments.routes');
const majorsRoutes = require('./majors.routes');
const coursesRoutes = require('./courses.routes');
const classRoutes = require('./class.routes');

function routes(app) {
    app.use('/api/users', userRoutes);
    app.use('/api/departments', departmentsRoutes);
    app.use('/api/majors', majorsRoutes);
    app.use('/api/courses', coursesRoutes);
    app.use('/api/classes', classRoutes);
}

module.exports = routes;
