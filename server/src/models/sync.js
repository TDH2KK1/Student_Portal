const userModel = require('../models/users.model');
const apiKeyModel = require('../models/apiKey.model');
const departmentModel = require('../models/departments.model');
const majorModel = require('../models/majors.model');
const courseModel = require('../models/courses.model');
const classModel = require('../models/class.model');

const sync = async () => {
    await userModel.sync({ alter: true });
    await apiKeyModel.sync({ alter: true });
    await departmentModel.sync({ alter: true });
    await majorModel.sync({ alter: true });
    await courseModel.sync({ alter: true });
    await classModel.sync({ alter: true });
};

module.exports = sync;
