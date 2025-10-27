const { DataTypes } = require('sequelize');
const { connect } = require('../config/connectDB');

const classModel = connect.define(
    'classes',
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        classCode: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        className: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        facultyId: {
            // bảng khoa
            type: DataTypes.UUID,
            allowNull: false,
        },
        teacherId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
    },
    {
        freezeTableName: true, // 👈 Giữ nguyên tên bảng là 'users'
        timestamps: true,
    },
);

module.exports = classModel;
