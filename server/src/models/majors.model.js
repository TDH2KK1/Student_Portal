const { DataTypes } = require('sequelize');
const { connect } = require('../config/connectDB');

/// bảng ngành học

const Major = connect.define(
    'majors',
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        majorCode: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        majorName: {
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
    },
    {
        freezeTableName: true, // 👈 Giữ nguyên tên bảng là 'users'
        timestamps: true,
    },
);

module.exports = Major;
