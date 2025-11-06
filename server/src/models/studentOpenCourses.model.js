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
        attendanceScore: {
            type: DataTypes.FLOAT,
            allowNull: true,
            comment: 'Điểm chuyên cần (10%)',
        },
        midtermScore: {
            type: DataTypes.FLOAT,
            allowNull: true,
            comment: 'Điểm giữa kỳ (30%)',
        },
        finalScore: {
            type: DataTypes.FLOAT,
            allowNull: true,
            comment: 'Điểm cuối kỳ (60%)',
        },
        totalScore: {
            type: DataTypes.FLOAT,
            allowNull: true,
            comment: 'Điểm tổng kết (tự động tính)',
        },
        score: {
            type: DataTypes.FLOAT,
            allowNull: true,
            comment: 'Điểm tổng kết (deprecated - dùng totalScore)',
        },
    },
    {
        freezeTableName: true, // 👈 Giữ nguyên tên bảng là 'users'
        timestamps: true,
    },
);

module.exports = studentOpenCoursesModel;
