const { DataTypes } = require('sequelize');
const { connect } = require('../config/connectDB');

const Student = connect.define(
    'students',
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        userId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        studentCode: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        majorId: {
            // bảng ngành
            type: DataTypes.UUID,
            allowNull: false,
        },
        schoolYear: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    },
    {
        freezeTableName: true, // 👈 Giữ nguyên tên bảng là 'users'
        timestamps: true,
    },
);

module.exports = Student;
