const { AuthFailureError, BadRequestError } = require('../core/error.response');
const { verifyToken } = require('../utils/jwt');
const modelUser = require('../models/users.model');
const modelRole = require('../models/role.model');

const asyncHandler = (fn) => {
    return (req, res, next) => {
        fn(req, res, next).catch(next);
    };
};

const authUser = async (req, res, next) => {
    try {
        const header = req.headers['authorization'] || req.headers['Authorization'];
        const bearer = header && header.startsWith('Bearer ');
        const token = bearer ? header.slice(7) : req.cookies.token;
        if (!token) throw new AuthFailureError('Vui lòng đăng nhập');
        const decoded = await verifyToken(token);
        req.user = decoded;
        next();
    } catch (error) {
        console.log(error);

        next(error);
    }
};

const authAdmin = async (req, res, next) => {
    try {
        const header = req.headers['authorization'] || req.headers['Authorization'];
        const bearer = header && header.startsWith('Bearer ');
        const token = bearer ? header.slice(7) : req.cookies.token;
        if (!token) throw new AuthFailureError('Bạn không có quyền truy cập');
        const decoded = await verifyToken(token);
        const { id } = decoded;

        const findUser = await modelUser.findOne({ where: { id } });

        const role = await modelRole.findOne({ where: { id: findUser.dataValues.roleId } });

        if (!role) {
            throw new AuthFailureError('Role không tồn tại');
        }

        if (!findUser || role.dataValues.name !== 'admin') {
            throw new AuthFailureError('Bạn không có quyền truy cập');
        }
        next();
    } catch (error) {
        next(error);
    }
};

// Middleware chỉ cho phép ADMIN (không cho staff)
const authAdminOnly = async (req, res, next) => {
    try {
        const header = req.headers['authorization'] || req.headers['Authorization'];
        const bearer = header && header.startsWith('Bearer ');
        const token = bearer ? header.slice(7) : req.cookies.token;
        if (!token) throw new AuthFailureError('Bạn không có quyền truy cập');
        const decoded = await verifyToken(token);
        const { id } = decoded;

        const findUser = await modelUser.findOne({ where: { id } });

        const role = await modelRole.findOne({ where: { id: findUser.dataValues.roleId } });

        if (!role) {
            throw new AuthFailureError('Role không tồn tại');
        }

        // Chỉ cho phép admin, không cho staff
        if (!findUser || role.dataValues.name !== 'admin') {
            throw new AuthFailureError('Chỉ Admin mới có quyền thực hiện hành động này');
        }

        req.user = decoded;
        req.userRole = role.dataValues.name;
        next();
    } catch (error) {
        next(error);
    }
};

// Middleware chỉ cho phép STAFF (không cho admin, teacher, student)
const authStaff = async (req, res, next) => {
    try {
        const header = req.headers['authorization'] || req.headers['Authorization'];
        const bearer = header && header.startsWith('Bearer ');
        const token = bearer ? header.slice(7) : req.cookies.token;
        if (!token) throw new AuthFailureError('Bạn không có quyền truy cập');
        const decoded = await verifyToken(token);
        const { id } = decoded;

        const findUser = await modelUser.findOne({ where: { id } });
        if (!findUser) {
            throw new AuthFailureError('User không tồn tại');
        }

        const role = await modelRole.findOne({ where: { name: 'staff' } });
        if (!role) throw new AuthFailureError('Role không tồn tại');
        if (!findUser || findUser.dataValues.roleId !== role.id)
            throw new AuthFailureError('Bạn không có quyền truy cập');

        req.user = decoded;
        req.userRole = role.name;
        next();
    } catch (error) {
        next(error);
    }
};

module.exports = {
    asyncHandler,
    authUser,
    authAdmin,
    authAdminOnly,
    authStaff,
};
