const { DataTypes } = require('sequelize');
const { connect } = require('../config/connectDB');

/// bảng khoa

const department = connect.define('departments', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },

    departmentCode: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    departmentName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
});

module.exports = department;
