const express = require('express');
const router = express.Router();

const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'src/uploads/avatars');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    },
});

var upload = multer({ storage: storage });

const userController = require('../controller/user.controller');

const { asyncHandler, authUser, authAdmin } = require('../auth/checkAuth');

router.post('/register', asyncHandler(userController.createUser));
router.get('/auth', authUser, asyncHandler(userController.auth));
router.post('/login', asyncHandler(userController.login));
router.post('/logout', authUser, asyncHandler(userController.logout));
router.get('/refresh-token', asyncHandler(userController.refreshToken));
router.delete('/delete-user/:id', authAdmin, asyncHandler(userController.deleteUser));
router.put('/update-teacher/:id', asyncHandler(userController.updateTeacher));
router.put('/profile', authUser, asyncHandler(userController.updateProfile));
router.put('/change-password', authUser, asyncHandler(userController.changePassword));
router.post('/forgot-password', asyncHandler(userController.forgotPassword));
router.post('/reset-password', asyncHandler(userController.resetPassword));

router.get('/admin/users', asyncHandler(userController.getAllUserAdmin));
router.get('/admin/teachers', asyncHandler(userController.getTeacher));
router.put('/admin/students/:id', asyncHandler(userController.updateStudent));
router.put('/admin/staff/:id', asyncHandler(userController.updateStaff));

module.exports = router;
