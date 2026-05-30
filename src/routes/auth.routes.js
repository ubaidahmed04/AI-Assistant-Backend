const express = require('express');
const router = express.Router();

const {
  register,
  login,
  me,
  changePassword,
} = require('../controllers/auth.controller');
const protect = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const {
  registerValidator,
  loginValidator,
  changePasswordValidator,
} = require('../validators/auth.validator');

router.post('/register', registerValidator, validate, register);
router.post('/login', loginValidator, validate, login);
router.get('/me', protect, me);
router.put('/change-password', protect, changePasswordValidator, validate, changePassword);

module.exports = router;
