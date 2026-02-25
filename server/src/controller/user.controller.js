const { BadRequestError } = require('../core/error.response');
const { OK } = require('../core/success.response');
const UserService = require('../services/users.service');

function setCookie(res, token, refreshToken) {
    const isProd = process.env.NODE_ENV === 'production';
    const sameSite = isProd ? 'Strict' : 'Lax';

    // Cookie token
    res.cookie('token', token, {
        httpOnly: true,
        secure: isProd,
        sameSite,
        maxAge: 15 * 60 * 1000,
    });

    // Cookie trạng thái login
    res.cookie('logged', 1, {
        httpOnly: false,
        secure: isProd,
        sameSite,
        maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // Cookie refreshToken
    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: isProd,
        sameSite,
        maxAge: 7 * 24 * 60 * 60 * 1000,
    });
}

class UserController {
    async createUser(req, res) {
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
        } = req.body;
        if (!fullName || !email || !password) {
            throw new BadRequestError('Vui lòng nhập đầy đủ thông tin');
        }

        const data = await UserService.createUser({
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
        });

        return new OK({ message: 'Tạo user thành công', metadata: data }).send(res);
    }

    async login(req, res) {
        const { email, password } = req.body;
        if (!email || !password) {
            throw new BadRequestError('Vui lòng nhập đầy đủ thông tin');
        }
        const data = {
            email,
            password,
        };
        const { user, token, refreshToken, role } = await UserService.login(data);

        setCookie(res, token, refreshToken);
        return new OK({ message: 'Đăng nhập thành công', metadata: { user, token, refreshToken, role } }).send(res);
    }

    async auth(req, res) {
        const { id } = req.user;
        const data = await UserService.authUser(id);
        new OK({
            message: 'success',
            metadata: data,
        }).send(res);
    }

    async logout(req, res) {
        const { id } = req.user;
        const { status } = await UserService.logout(id);
        if (status === 200) {
            res.clearCookie('token');
            res.clearCookie('refreshToken');
            res.clearCookie('logged');
            return new OK({ message: 'success' }).send(res);
        } else {
            throw new BadRequestError('Đăng xuất thất bại');
        }
    }

    async refreshToken(req, res) {
        const { refreshToken } = req.cookies;
        if (!refreshToken) {
            throw new BadRequestError('Vui lòng đăng nhập lại');
        }
        const { token } = await UserService.refreshToken(refreshToken);

        res.cookie('token', token, {
            httpOnly: true, // Chặn truy cập từ JavaScript (bảo mật hơn)
            secure: true, // Chỉ gửi trên HTTPS (để đảm bảo an toàn)
            sameSite: 'Strict', // Chống tấn công CSRF
            maxAge: 15 * 60 * 1000, // 15 phút
        });

        res.cookie('logged', 1, {
            httpOnly: false, // Chặn truy cập từ JavaScript (bảo mật hơn)
            secure: true, // Chỉ gửi trên HTTPS (để đảm bảo an toàn)
            sameSite: 'Strict', // Chống tấn công CSRF
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 ngày
        });

        const data = {
            token,
        };

        return new OK({ message: 'success', metadata: data }).send(res);
    }

    async getAllUserAdmin(req, res) {
        const data = await UserService.getAllUserAdmin();
        new OK({ message: 'success', metadata: data }).send(res);
    }

    async getTeacher(req, res) {
        const data = await UserService.getTeacher();
        new OK({ message: 'success', metadata: data }).send(res);
    }

    async updateStudent(req, res) {
        const { id } = req.params;
        const {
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
        } = req.body;
        const data = await UserService.updateStudent(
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
        );
        new OK({ message: 'success', metadata: data }).send(res);
    }

    async deleteUser(req, res) {
        const { id } = req.params;
        const data = await UserService.deleteUser(id);
        new OK({ message: 'success', metadata: data }).send(res);
    }

    async updateTeacher(req, res) {
        const { id } = req.params;
        const {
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
        } = req.body;
        const data = await UserService.updateTeacher(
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
        );
        new OK({ message: 'success', metadata: data }).send(res);
    }
    
    async updateStaff(req, res) {
        const { id } = req.params;
        const {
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
        } = req.body;
        const data = await UserService.updateStaff(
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
        );
        new OK({ message: 'success', metadata: data }).send(res);
    }
    
    async updateProfile(req, res) {
        const { id } = req.user;
        const { fullName, phone, address, birthDay } = req.body;

        const data = await UserService.updateProfile(id, {
            fullName,
            phone,
            address,
            birthDay,
        });

        return new OK({ message: 'Cập nhật thông tin thành công', metadata: data }).send(res);
    }

    async changePassword(req, res) {
        const { id } = req.user;
        const { currentPassword, newPassword } = req.body;
        const data = await UserService.changePassword(id, currentPassword, newPassword);
        return new OK({ message: 'Đổi mật khẩu thành công', metadata: data }).send(res);
    }

    async forgotPassword(req, res) {
        const { email } = req.body;
        const data = await UserService.forgotPassword(email);
        return new OK({ message: 'OTP đã được gửi', metadata: data }).send(res);
    }

    async resetPassword(req, res) {
        const { email, otp, newPassword } = req.body;
        const data = await UserService.resetPassword(email, otp, newPassword);
        return new OK({ message: 'Đặt lại mật khẩu thành công', metadata: data }).send(res);
    }
}

module.exports = new UserController();
