const { DataTypes } = require('sequelize');
const { connect } = require('../config/connectDB');

const openCourseModel = connect.define(
    'openCourses',
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        courseId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        departmentId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        majorId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        teacherId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        semester: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        maxStudents: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        startDate: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        endDate: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        schedule: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        status: {
            type: DataTypes.ENUM('active', 'inactive'),
            allowNull: false,
            defaultValue: 'active',
        },
    },
    {
        freezeTableName: true, // 👈 Giữ nguyên tên bảng là 'users'
        timestamps: true,
    },
);

module.exports = openCourseModel;
