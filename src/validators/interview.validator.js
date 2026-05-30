const { body } = require('express-validator');

const createInterviewValidator = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('difficulty').trim().notEmpty().withMessage('Difficulty is required'),
];

const updateInterviewValidator = [
  body('title').optional().trim().notEmpty(),
  body('category').optional().trim().notEmpty(),
  body('difficulty').optional().trim().notEmpty(),
  body('status').optional().trim().notEmpty(),
  body('score').optional().isInt().withMessage('Score must be a number'),
];

module.exports = { createInterviewValidator, updateInterviewValidator };
