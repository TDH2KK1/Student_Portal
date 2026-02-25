const { DataTypes } = require('sequelize');
const { connect } = require('../config/connectDB');

const User = connect.define(
    'users',
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        fullName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        address: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        birthDay: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        password: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        startDate: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        endDate: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        departmentId: {
            type: DataTypes.UUID,
            allowNull: true,
        },
        majorId: {
            type: DataTypes.UUID,
            allowNull: true,
        },
        classId: {
            type: DataTypes.UUID,
            allowNull: true,
        },
        studentCode: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        roleId: {
            type: DataTypes.UUID,
            allowNull: true,
        },
        status: {
            type: DataTypes.ENUM('active', 'inactive', 'left', 'suspended', 'graduated'),
            allowNull: false,
            defaultValue: 'active',
        },
    },
    {
        freezeTableName: true, // 👈 Giữ nguyên tên bảng là 'users'
        timestamps: true,
    },
);

module.exports = User;
