const modelUser = require('../models/users.model');
const modelApiKey = require('../models/apiKey.model');
const modelRole = require('../models/role.model');
const modelDepartment = require('../models/departments.model');
const modelMajor = require('../models/majors.model');

const { createToken, createRefreshToken, createApiKey, verifyToken } = require('../utils/jwt');
const { jwtDecode } = require('jwt-decode');
const jwt = require('jsonwebtoken');

const { ConflictRequestError, BadRequestError } = require('../core/error.response');

const otpGenerator = require('otp-generator');
const bcrypt = require('bcrypt');
const CryptoJS = require('crypto-js');
const SendMailForgotPassword = require('../utils/sendMailForgotPassword');

class UserService {
    async createUser(data) {
        const {
            fullName,
            email,
            password,
            roleId,
            birthDay,
            phone,
            address,
            startDate,
            endDate,
            departmentId,
            majorId,
        } = data;
        const findUser = await modelUser.findOne({ where: { email } });
        if (findUser) {
            throw new ConflictRequestError('Email đã tồn tại');
        }

        const saltRounds = 10;
        const salt = bcrypt.genSaltSync(saltRounds);
        const passwordHash = bcrypt.hashSync(password, salt);

        // Tạo user mới
        const newUser = await modelUser.create({
            fullName,
            email,
            password: passwordHash,
            birthDay,
            phone,
            address,
            startDate,
            endDate,
            roleId,
            departmentId,
            majorId,
        });

        return newUser;
    }

    async authUser(id) {
        const findUser = await modelUser.findOne({ where: { id } });
        const findDepartmentId = await modelDepartment.findOne({ where: { id: findUser.departmentId } });
        const findMajorId = await modelMajor.findOne({ where: { id: findUser.majorId } });

        const data = {
            ...findUser.dataValues,
            departmentName: findDepartmentId?.departmentName || null,
            majorName: findMajorId?.majorName || null,
        };
        if (!findUser) {
            throw new BadRequestError('User không tồn tại');
        }
        const userString = JSON.stringify(data);
        const auth = CryptoJS.AES.encrypt(userString, process.env.SECRET_CRYPTO).toString();
        return auth;
    }

    async login(data) {
        const { email, password } = data;
        const user = await modelUser.findOne({ where: { email } });
        if (!user) {
            throw new BadRequestError('Tài khoản hoặc mật khẩu không chính xác');
        }

        const role = await modelRole.findOne({ where: { id: user.roleId } });
        if (!role) {
            throw new BadRequestError('Role không tồn tại');
        }

        const checkPassword = bcrypt.compareSync(password, user.password);
        if (!checkPassword) {
            throw new BadRequestError('Tài khoản hoặc mật khẩu không chính xác');
        }
        await createApiKey(user.id);

        const token = await createToken({ id: user.id });
        const refreshToken = await createRefreshToken({ id: user.id });
        return { user, token, refreshToken, role: role.dataValues.name };
    }

    async logout(id) {
        await modelApiKey.destroy({ where: { userId: id } });
        return { status: 200 };
    }

    async refreshToken(refreshToken) {
        const decoded = await verifyToken(refreshToken);

        const user = await modelUser.findOne({ where: { id: decoded.id } });

        const token = await createToken({ id: user.id });
        return { token };
    }

    async getAllUserAdmin() {
        const data = await modelUser.findAll();
        const newData = await Promise.all(
            data.map(async (user) => {
                const department = await modelDepartment.findOne({ where: { id: user.departmentId } });
                const major = await modelMajor.findOne({ where: { id: user.majorId } });
                const role = await modelRole.findOne({ where: { id: user.roleId } });
                return {
                    ...user.dataValues,
                    departmentName: department?.departmentName || null,
                    majorName: major?.majorName || null,
                    roleName: role?.name || null,
                };
            }),
        );
        return newData;
    }

    async getTeacher() {
        const idTeacher = await modelRole.findOne({ where: { name: 'teacher' } });
        const data = await modelUser.findAll({ where: { roleId: idTeacher.id } });
        return data;
    }

    async updateStudent(
        id,
        fullName,
        email,
        password,
        role,
        birthDay,
        phone,
        address,
        startDate,
        endDate,
        departmentId,
        majorId,
        classId,
    ) {
        const user = await modelUser.findOne({ where: { id } });
        if (!user) {
            throw new BadRequestError('Tài khoản không tồn tại');
        }
        user.fullName = fullName;
        user.email = email;
        user.password = password;
        user.role = role;
        user.birthDay = birthDay;
        user.phone = phone;
        user.address = address;
        user.startDate = startDate;
        user.endDate = endDate;
        user.departmentId = departmentId;
        user.majorId = majorId;
        user.classId = classId;
        await user.save();
        return user;
    }

    async deleteUser(userId) {
        const user = await modelUser.findOne({ where: { id: userId } });
        if (!user) {
            throw new BadRequestError('Tài khoản không tồn tại');
        }
        await user.destroy();
        return user;
    }

    async updateTeacher(id, data) {
        const user = await modelUser.findOne({ where: { id } });
        if (!user) {
            throw new BadRequestError('Tài khoản không tồn tại');
        }
        user.fullName = data.fullName;
        user.email = data.email;
        user.password = data.password;
        user.role = data.role;
        user.birthDay = data.birthDay;
        user.phone = data.phone;
        user.address = data.address;
        user.startDate = data.startDate;
        user.endDate = data.endDate;
        user.departmentId = data.departmentId;
        user.majorId = data.majorId;
        await user.save();
        return user;
    }

    async updateProfile(userId, data) {
        const user = await modelUser.findOne({ where: { id: userId } });
        if (!user) {
            throw new BadRequestError('Tài khoản không tồn tại');
        }

        // Chỉ cập nhật các trường được phép
        if (data.fullName !== undefined) user.fullName = data.fullName;
        if (data.phone !== undefined) user.phone = data.phone;
        if (data.address !== undefined) user.address = data.address;
        if (data.birthDay !== undefined) user.birthDay = data.birthDay;

        await user.save();
        return user;
    }
}

module.exports = new UserService();
