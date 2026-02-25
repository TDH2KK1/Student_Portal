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
const otpModel = require('../models/otp.model');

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
            classId,
            studentCode,
            status,
        } = data;
        const findEmail = await modelUser.findOne({ where: { email } });
        const findFullName = await modelUser.findOne({ where: { fullName } });
        const findPhone = await modelUser.findOne({ where: { phone } });
        const role = await modelRole.findOne({ where: { id: roleId } });
        const stD = new Date(startDate);
        const enD = new Date(endDate);

        //Kiem tra tuoi hop le cua sinh vien
        if (role?.name === 'student') {
            const bDate = new Date(birthDay);
            if (isNaN(bDate.getTime())) {
                throw new BadRequestError('Ngày sinh không hợp lệ');
            }
            
            const today = new Date();
            let age = today.getFullYear() - bDate.getFullYear();
            if (age < 18) {
                throw new BadRequestError('Sinh viên phải từ 18 tuổi trở lên');
            }
        }
        //Kiem tra tuoi hop le cua giang vien
        if (role?.name === 'teacher') {
            const bDate = new Date(birthDay);
            if (isNaN(bDate.getTime())) {
                throw new BadRequestError('Ngày sinh không hợp lệ');
            }
            
            const today = new Date();
            let age = today.getFullYear() - bDate.getFullYear();
            if (age < 22) {
                throw new BadRequestError('Giảng viên phải từ 22 tuổi trở lên');
            }
            if (age > 65) {
                throw new BadRequestError('Giảng viên không được quá 65 tuổi');
            }
        }
        //Kiem tra tuoi hop le cua nhan vien
        if (role?.name === 'staff') {
            const bDate = new Date(birthDay);
            if (isNaN(bDate.getTime())) {
                throw new BadRequestError('Ngày sinh không hợp lệ');
            }
            
            const today = new Date();
            let age = today.getFullYear() - bDate.getFullYear();
            if (age < 22) {
                throw new BadRequestError('Nhân viên phải từ 22 tuổi trở lên');
            }
            if (age > 65) {
                throw new BadRequestError('Nhân viên không được quá 65 tuổi');
            }
        }
        
        //Kiem tra ngay bat dau va ket thuc khong duoc trung nhau
        if(stD.getTime() === enD.getTime()) {
            throw new BadRequestError('Ngày bắt đầu và ngày kết thúc không được trùng nhau');
        }

        // Kiem tra trung lap email
        if (findEmail) {
            throw new ConflictRequestError('Email đã tồn tại');
        }

        // Kiem tra trung lap ho ten
        if (findFullName) {
            throw new ConflictRequestError('Họ tên đã tồn tại');
        }

        // Kiem tra trung lap so dien thoai
        if (findPhone) {
            throw new ConflictRequestError('Số điện thoại đã tồn tại');
        }

        if (studentCode) {
            const existingStudentCode = await modelUser.findOne({ where: { studentCode } });
            if (existingStudentCode) {
                throw new ConflictRequestError('Mã sinh viên đã tồn tại');
            }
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
            classId,
            studentCode,
            status,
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

        if (user.status && user.status !== 'active') {
            throw new BadRequestError('Tài khoản không hoạt động');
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
        const data = await modelUser.findAll({
            order: [['createdAt', 'ASC']],
        });
        const newData = await Promise.all(
            data.map(async (user) => {
                const department = await modelDepartment.findOne({ where: { id: user.departmentId } });
                const major = await modelMajor.findOne({ where: { id: user.majorId } });
                const role = await modelRole.findOne({ where: { id: user.roleId } });
                const clazz = await require('../models/class.model').findOne({ where: { id: user.classId } });
                return {
                    ...user.dataValues,
                    departmentName: department?.departmentName || null,
                    majorName: major?.majorName || null,
                    roleName: role?.name || null,
                    className: clazz?.className || null,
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
        studentCode,
        status,
    ) {
        const user = await modelUser.findOne({ where: { id } });
        if (!user) {
            throw new BadRequestError('Tài khoản không tồn tại');
        }

        // lấy id role mới nếu có, nếu không thì dùng roleId hiện tại của user
        const roleIdToCheck = role || user.roleId;
        const role1 = await modelRole.findOne({ where: { id: roleIdToCheck } });

        if (role1?.name === 'student') {
            const bDate = new Date(birthDay);
            if (isNaN(bDate.getTime())) {
                throw new BadRequestError('Ngày sinh không hợp lệ');
            }

            const today = new Date();
            let age = today.getFullYear() - bDate.getFullYear();
            const m = today.getMonth() - bDate.getMonth();
            if (m < 0 || (m === 0 && today.getDate() < bDate.getDate())) {
                age--;
            }
            if (age < 18) {
                throw new BadRequestError('Sinh viên phải từ 18 tuổi trở lên');
            }
        }

        if (email && email !== user.email) {
            const existingEmailUser = await modelUser.findOne({ where: { email } });
            if (existingEmailUser) {
                throw new ConflictRequestError('Email đã tồn tại');
            }
        }

        //Kiem tra ngay bat dau va ket thuc khong duoc trung nhau
        if( startDate && endDate) {
            const stD = new Date(startDate);
            const enD = new Date(endDate);
            if(stD.getTime() === enD.getTime()) {
                throw new BadRequestError('Ngày bắt đầu và ngày kết thúc không được trùng nhau');
            }
        }

        if (fullName && fullName !== user.fullName) {
            const existingFullNameUser = await modelUser.findOne({ where: { fullName } });
            if (existingFullNameUser) {
                throw new ConflictRequestError('Họ tên đã tồn tại');
            }
        }

        if (phone && phone !== user.phone) {
            const existingPhoneUser = await modelUser.findOne({ where: { phone } });
            if (existingPhoneUser) {
                throw new ConflictRequestError('Số điện thoại đã tồn tại');
            }
        }

        if (studentCode && studentCode !== user.studentCode) {
            const existingStudentCodeUser = await modelUser.findOne({ where: { studentCode } });
            if (existingStudentCodeUser) {
                throw new ConflictRequestError('Mã sinh viên đã tồn tại');
            }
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
        user.studentCode = studentCode;
        user.status = status;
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

    async updateTeacher(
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
        status,
    ) {
        const user = await modelUser.findOne({ where: { id } });
        if (!user) {
            throw new BadRequestError('Tài khoản không tồn tại');
        }

        // // lấy id role mới nếu có, nếu không thì dùng roleId hiện tại của user
        const roleIdToCheck = role || user.roleId;
        const role1 = await modelRole.findOne({ where: { id: roleIdToCheck } });

        if (role1?.name === 'teacher') {
            const bDate = new Date(birthDay);
            if (isNaN(bDate.getTime())) {
                throw new BadRequestError('Ngày sinh không hợp lệ');
            }

            const today = new Date();
            let age = today.getFullYear() - bDate.getFullYear();
            if (age < 22) {
                throw new BadRequestError('Giảng viên phải từ 22 tuổi trở lên');
            }
            if (age > 65) {
                throw new BadRequestError('Giảng viên không được quá 65 tuổi');
            }
        }

        if (email && email !== user.email) {
            const existingEmailUser = await modelUser.findOne({ where: { email } });
            if (existingEmailUser) {
                throw new ConflictRequestError('Email đã tồn tại');
            }
        }

        //Kiem tra ngay bat dau va ket thuc khong duoc trung nhau
        if(startDate && endDate) {
            const stD = new Date(startDate);
            const enD = new Date(endDate);
            if(stD.getTime() === enD.getTime()) {
                throw new BadRequestError('Ngày bắt đầu và ngày kết thúc không được trùng nhau');
            }
        }

        if (fullName && fullName !== user.fullName) {
            const existingFullNameUser = await modelUser.findOne({ where: { fullName } });
            if (existingFullNameUser) {
                throw new ConflictRequestError('Họ tên đã tồn tại');
            }
        }

        if (phone && phone !== user.phone) {
            const existingPhoneUser = await modelUser.findOne({ where: { phone } });
            if (existingPhoneUser) {
                throw new ConflictRequestError('Số điện thoại đã tồn tại');
            }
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
        user.status = status;
        await user.save();
        return user;
    }
    
    async updateStaff(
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
        status,
    ) {
        const user = await modelUser.findOne({ where: { id } });
        if (!user) {
            throw new BadRequestError('Tài khoản không tồn tại');
        }

        // // lấy id role mới nếu có, nếu không thì dùng roleId hiện tại của user
        const roleIdToCheck = role || user.roleId;
        const role1 = await modelRole.findOne({ where: { id: roleIdToCheck } });

        if (role1?.name === 'staff') {
            const bDate = new Date(birthDay);
            if (isNaN(bDate.getTime())) {
                throw new BadRequestError('Ngày sinh không hợp lệ');
            }

            const today = new Date();
            let age = today.getFullYear() - bDate.getFullYear();
            if (age < 22) {
                throw new BadRequestError('Nhân viên phải từ 22 tuổi trở lên');
            }
            if (age > 65) {
                throw new BadRequestError('Nhân viên không được quá 65 tuổi');
            }
        }

        if (email && email !== user.email) {
            const existingEmailUser = await modelUser.findOne({ where: { email } });
            if (existingEmailUser) {
                throw new ConflictRequestError('Email đã tồn tại');
            }
        }

        //Kiem tra ngay bat dau va ket thuc khong duoc trung nhau
        if(startDate && endDate) {
            const stD = new Date(startDate);
            const enD = new Date(endDate);
            if(stD.getTime() === enD.getTime()) {
                throw new BadRequestError('Ngày bắt đầu và ngày kết thúc không được trùng nhau');
            }
        }

        if (fullName && fullName !== user.fullName) {
            const existingFullNameUser = await modelUser.findOne({ where: { fullName } });
            if (existingFullNameUser) {
                throw new ConflictRequestError('Họ tên đã tồn tại');
            }
        }

        if (phone && phone !== user.phone) {
            const existingPhoneUser = await modelUser.findOne({ where: { phone } });
            if (existingPhoneUser) {
                throw new ConflictRequestError('Số điện thoại đã tồn tại');
            }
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
        user.status = status;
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

    async changePassword(userId, currentPassword, newPassword) {
        const user = await modelUser.findOne({ where: { id: userId } });
        if (!user) {
            throw new BadRequestError('Tài khoản không tồn tại');
        }
        const ok = bcrypt.compareSync(currentPassword, user.password || '');
        if (!ok) {
            throw new BadRequestError('Mật khẩu hiện tại không đúng');
        }
        const saltRounds = 10;
        const salt = bcrypt.genSaltSync(saltRounds);
        const passwordHash = bcrypt.hashSync(newPassword, salt);
        user.password = passwordHash;
        await user.save();
        return { status: 'changed' };
    }

    async forgotPassword(email) {
        const user = await modelUser.findOne({ where: { email } });
        if (!user) {
            throw new (require('../core/error.response').BadRequestError)('Tài khoản không tồn tại trong hệ thống')
        }
        const otp = otpGenerator.generate(6, { upperCase: false, specialChars: false, alphabets: false });
        // Thay upsert bằng create/update để tránh phụ thuộc unique khi DB chưa đồng bộ
        const existing = await otpModel.findOne({ where: { email, type: 'forgotpassword' } });
        if (existing) {
            await existing.update({ otp });
        } else {
            await otpModel.create({ email, otp, type: 'forgotpassword' });
        }
        const hasEmailConfig = !!process.env.USER_EMAIL && !!process.env.EMAIL_APP_PASSWORD;
        const deliverInline =
            String(process.env.OTP_DELIVERY || '').toLowerCase() === 'inline' ? true : !hasEmailConfig;
        if (deliverInline) {
            return { status: 'sent', otp, inline: true };
        }
        try {
            await SendMailForgotPassword(email, otp);
            return { status: 'sent' };
        } catch (e) {
            // Fallback gửi inline nếu email cấu hình lỗi để tránh 500 ở môi trường dev
            return { status: 'sent', otp, inline: true };
        }
    }

    async resetPassword(email, otp, newPassword) {
        const record = await otpModel.findOne({ where: { email, type: 'forgotpassword' } });
        if (!record || record.otp !== otp) {
            throw new BadRequestError('OTP không hợp lệ');
        }
        const createdAt = new Date(record.createdAt);
        const now = new Date();
        const diffMs = now - createdAt;
        const tenMinutesMs = 10 * 60 * 1000;
        if (diffMs > tenMinutesMs) {
            await otpModel.destroy({ where: { email, type: 'forgotpassword' } });
            throw new BadRequestError('OTP đã hết hạn');
        }
        const user = await modelUser.findOne({ where: { email } });
        if (!user) {
            throw new BadRequestError('Tài khoản không tồn tại');
        }
        const saltRounds = 10;
        const salt = bcrypt.genSaltSync(saltRounds);
        const passwordHash = bcrypt.hashSync(newPassword, salt);
        user.password = passwordHash;
        await user.save();
        await otpModel.destroy({ where: { email, type: 'forgotpassword' } });
        return { status: 'reset' };
    }
}

module.exports = new UserService();
