const express = require('express');
const router = express.Router();

const { createResult, getResults } = require('../controllers/result.controller');
const protect = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const { createResultValidator } = require('../validators/result.validator');

router.use(protect);

router.post('/', createResultValidator, validate, createResult);
router.get('/:interviewId', getResults);

module.exports = router;
