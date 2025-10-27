const { DataTypes } = require('sequelize');
const { connect } = require('../config/connectDB');

const Course = connect.define(
    'courses',
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        courseCode: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        courseName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        departmentId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        majorId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        credit: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        semester: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    },
    {
        freezeTableName: true, // 👈 Giữ nguyên tên bảng là 'users'
        timestamps: true,
    },
);

module.exports = Course;
