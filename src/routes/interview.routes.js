const express = require('express');
const router = express.Router();

const {
  createInterview,
  getInterviews,
  getInterview,
  updateInterview,
  deleteInterview,
} = require('../controllers/interview.controller');
const protect = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const {
  createInterviewValidator,
  updateInterviewValidator,
} = require('../validators/interview.validator');

router.use(protect);

router.post('/', createInterviewValidator, validate, createInterview);
router.get('/', getInterviews);
router.get('/:id', getInterview);
router.put('/:id', updateInterviewValidator, validate, updateInterview);
router.delete('/:id', deleteInterview);

module.exports = router;
