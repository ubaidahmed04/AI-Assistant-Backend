const prisma = require('../config/db');
const asyncHandler = require('../utils/asyncHandler');

// POST /api/interviews
const createInterview = asyncHandler(async (req, res) => {
  const { title, category, difficulty, status, score } = req.body;

  const interview = await prisma.interview.create({
    data: {
      userId: req.user.id,
      title,
      category,
      difficulty,
      ...(status !== undefined && { status }),
      ...(score !== undefined && { score: parseInt(score, 10) }),
    },
  });

  res.status(201).json({ interview });
});

// GET /api/interviews
const getInterviews = asyncHandler(async (req, res) => {
  const interviews = await prisma.interview.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: 'desc' },
  });
  res.json({ interviews });
});

// GET /api/interviews/:id
const getInterview = asyncHandler(async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const interview = await prisma.interview.findUnique({
    where: { id },
    include: { results: true },
  });

  if (!interview || interview.userId !== req.user.id) {
    return res.status(404).json({ message: 'Interview not found' });
  }

  res.json({ interview });
});

// PUT /api/interviews/:id
const updateInterview = asyncHandler(async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { title, category, difficulty, status, score } = req.body;

  const existing = await prisma.interview.findUnique({ where: { id } });
  if (!existing || existing.userId !== req.user.id) {
    return res.status(404).json({ message: 'Interview not found' });
  }

  const interview = await prisma.interview.update({
    where: { id },
    data: {
      ...(title !== undefined && { title }),
      ...(category !== undefined && { category }),
      ...(difficulty !== undefined && { difficulty }),
      ...(status !== undefined && { status }),
      ...(score !== undefined && { score: parseInt(score, 10) }),
    },
  });

  res.json({ interview });
});

// DELETE /api/interviews/:id
const deleteInterview = asyncHandler(async (req, res) => {
  const id = parseInt(req.params.id, 10);

  const existing = await prisma.interview.findUnique({ where: { id } });
  if (!existing || existing.userId !== req.user.id) {
    return res.status(404).json({ message: 'Interview not found' });
  }

  await prisma.interview.delete({ where: { id } });
  res.json({ message: 'Interview deleted successfully' });
});

module.exports = {
  createInterview,
  getInterviews,
  getInterview,
  updateInterview,
  deleteInterview,
};
