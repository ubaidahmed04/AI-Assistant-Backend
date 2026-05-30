const prisma = require('../config/db');
const asyncHandler = require('../utils/asyncHandler');

// GET /api/dashboard/stats
const getStats = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const totalInterviews = await prisma.interview.count({ where: { userId } });
  const completedInterviews = await prisma.interview.count({
    where: { userId, status: 'completed' },
  });
  const totalResumes = await prisma.resume.count({ where: { userId } });

  const scoreAgg = await prisma.interview.aggregate({
    where: { userId, score: { not: null } },
    _avg: { score: true },
  });

  const averageScore = scoreAgg._avg.score
    ? Math.round(scoreAgg._avg.score)
    : 0;

  res.json({
    totalInterviews,
    completedInterviews,
    averageScore,
    totalResumes,
  });
});

module.exports = { getStats };
