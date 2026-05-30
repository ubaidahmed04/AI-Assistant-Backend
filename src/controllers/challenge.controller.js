const prisma = require('../config/db');
const asyncHandler = require('../utils/asyncHandler');

// GET /api/challenges
const getChallenges = asyncHandler(async (req, res) => {
  const challenges = await prisma.challenge.findMany({
    orderBy: { id: 'asc' },
  });
  res.json({ challenges });
});

// GET /api/challenges/:id
const getChallenge = asyncHandler(async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const challenge = await prisma.challenge.findUnique({ where: { id } });
  if (!challenge) {
    return res.status(404).json({ message: 'Challenge not found' });
  }
  res.json({ challenge });
});

module.exports = { getChallenges, getChallenge };
