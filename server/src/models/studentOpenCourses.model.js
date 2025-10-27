const { DataTypes } = require('sequelize');
const { connect } = require('../config/connectDB');

const studentOpenCoursesModel = connect.define(
    'studentOpenCourses',
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        studentId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        openCourseId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        status: {
            type: DataTypes.ENUM('active', 'registered'),
            allowNull: false,
            defaultValue: 'registered',
        },
        score: {
            type: DataTypes.FLOAT,
            allowNull: true,
        },
    },
    {
        freezeTableName: true, // 👈 Giữ nguyên tên bảng là 'users'
        timestamps: true,
    },
);

module.exports = studentOpenCoursesModel;
