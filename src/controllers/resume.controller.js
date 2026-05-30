const prisma = require('../config/db');
const asyncHandler = require('../utils/asyncHandler');

// POST /api/resume/upload
const uploadResume = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No PDF file uploaded' });
  }

  const fileUrl = `/uploads/${req.file.filename}`;

  // Mock AI analysis (no real AI integration)
  const mockAnalysis = {
    atsScore: 75,
    skillsMatch: 80,
    missingKeywords: 'React, Node.js, TypeScript',
    suggestions: 'Improve React and Node.js keywords.',
  };

  const resume = await prisma.resume.create({
    data: {
      userId: req.user.id,
      fileUrl,
      ...mockAnalysis,
    },
  });

  res.status(201).json({ resume });
});

// GET /api/resume
const getResumes = asyncHandler(async (req, res) => {
  const resumes = await prisma.resume.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: 'desc' },
  });
  res.json({ resumes });
});

module.exports = { uploadResume, getResumes };
