const express = require('express');
const router = express.Router();

const { asyncHandler, authUser, authAdmin } = require('../auth/checkAuth');

const classController = require('../controller/class.controller');

router.post('/create', authAdmin, asyncHandler(classController.createClass));
router.get('/list', authAdmin, asyncHandler(classController.getClasses));
router.put('/update/:id', authAdmin, asyncHandler(classController.updateClass));
router.delete('/delete/:id', authAdmin, asyncHandler(classController.deleteClass));

module.exports = router;
