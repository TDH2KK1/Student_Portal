const { DataTypes } = require('sequelize');
const { connect } = require('../config/connectDB');

const otp = connect.define(
    'otps',
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        otp: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        type: {
            type: DataTypes.ENUM('verifyaccount', 'forgotpassword'),
            allowNull: false,
        },
    },
    {
        freezeTableName: true,
        timestamps: true,
        indexes: [
            {
                unique: true,
                fields: ['email', 'type'],
                name: 'uniq_email_type',
            },
        ],
    },
);

module.exports = otp;
