const { DataTypes } = require('sequelize');
const { connect } = require('../config/connectDB');

const Attendance = connect.define(
    'attendance',
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        studentOpenCourseId: {
            type: DataTypes.UUID,
            allowNull: false,
            comment: 'Liên kết đến studentOpenCourses',
        },
        sessionNumber: {
            type: DataTypes.INTEGER,
            allowNull: false,
            comment: 'Buổi học thứ mấy',
        },
        isPresent: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true,
            comment: 'Có mặt (true) hoặc Vắng (false)',
        },
        absentDays: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0,
            comment: 'Số ngày vắng tích lũy tại thời điểm điểm danh',
        },
        attendanceDate: {
            type: DataTypes.DATEONLY,
            allowNull: false,
            comment: 'Ngày điểm danh',
        },
    },
    {
        freezeTableName: true,
        timestamps: true,
        indexes: [
            {
                unique: true,
                fields: ['studentOpenCourseId', 'sessionNumber'],
                name: 'unique_student_session',
            },
        ],
    },
);

module.exports = Attendance;
