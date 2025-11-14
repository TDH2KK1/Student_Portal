const express = require('express');
const router = express.Router();

const { asyncHandler, authUser, authAdmin } = require('../auth/checkAuth');

const roleController = require('../controller/role.controller');

router.post('/create', asyncHandler(roleController.createRole));
router.get('/all', asyncHandler(roleController.getAllRoles));

module.exports = router;
