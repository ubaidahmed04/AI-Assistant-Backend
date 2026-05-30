const express = require('express');
const router = express.Router();

const { uploadResume, getResumes } = require('../controllers/resume.controller');
const protect = require('../middleware/auth.middleware');
const { resumeUpload } = require('../config/multer');

router.use(protect);

router.post('/upload', resumeUpload.single('resume'), uploadResume);
router.get('/', getResumes);

module.exports = router;
