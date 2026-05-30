const { body } = require('express-validator');

const createResultValidator = [
  body('interviewId').isInt().withMessage('interviewId must be a number'),
  body('score').isInt().withMessage('Score must be a number'),
  body('strengths').optional().isString(),
  body('weaknesses').optional().isString(),
  body('suggestions').optional().isString(),
];

module.exports = { createResultValidator };
