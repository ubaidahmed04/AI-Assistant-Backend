const express = require('express');
const router = express.Router();

const {
  getProfile,
  updateProfile,
  updateAvatar,
} = require('../controllers/profile.controller');
const protect = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const { updateProfileValidator } = require('../validators/profile.validator');
const { avatarUpload } = require('../config/multer');

router.get('/', protect, getProfile);
router.put('/', protect, updateProfileValidator, validate, updateProfile);
router.post('/avatar', protect, avatarUpload.single('avatar'), updateAvatar);

module.exports = router;
