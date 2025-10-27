const express = require('express');
const router = express.Router();

const { asyncHandler, authUser, authAdmin } = require('../auth/checkAuth');

const majorsController = require('../controller/majors.controller');

router.post('/create', authAdmin, asyncHandler(majorsController.createMajor));
router.get('/list', authAdmin, asyncHandler(majorsController.getMajors));
router.put('/update/:id', authAdmin, asyncHandler(majorsController.updateMajor));
router.delete('/delete/:id', authAdmin, asyncHandler(majorsController.deleteMajor));

module.exports = router;
