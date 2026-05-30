const prisma = require('../config/db');
const asyncHandler = require('../utils/asyncHandler');

// POST /api/results
const createResult = asyncHandler(async (req, res) => {
  const { interviewId, score, strengths, weaknesses, suggestions } = req.body;

  const interview = await prisma.interview.findUnique({
    where: { id: parseInt(interviewId, 10) },
  });
  if (!interview || interview.userId !== req.user.id) {
    return res.status(404).json({ message: 'Interview not found' });
  }

  const result = await prisma.interviewResult.create({
    data: {
      interviewId: parseInt(interviewId, 10),
      score: parseInt(score, 10),
      strengths,
      weaknesses,
      suggestions,
    },
  });

  // keep the interview score in sync
  await prisma.interview.update({
    where: { id: interview.id },
    data: { score: parseInt(score, 10), status: 'completed' },
  });

  res.status(201).json({ result });
});

// GET /api/results/:interviewId
const getResults = asyncHandler(async (req, res) => {
  const interviewId = parseInt(req.params.interviewId, 10);

  const interview = await prisma.interview.findUnique({ where: { id: interviewId } });
  if (!interview || interview.userId !== req.user.id) {
    return res.status(404).json({ message: 'Interview not found' });
  }

  const results = await prisma.interviewResult.findMany({
    where: { interviewId },
    orderBy: { createdAt: 'desc' },
  });

  res.json({ results });
});

module.exports = { createResult, getResults };
