const express = require('express');
const router = express.Router();

const { asyncHandler, authUser, authAdmin } = require('../auth/checkAuth');

const departmentsController = require('../controller/departments.controller');

router.post('/create', authAdmin, asyncHandler(departmentsController.createDepartment));
router.get('/list', authAdmin, asyncHandler(departmentsController.getDepartments));
router.put('/update/:id', authAdmin, asyncHandler(departmentsController.updateDepartment));
router.delete('/delete/:id', authAdmin, asyncHandler(departmentsController.deleteDepartment));

module.exports = router;
