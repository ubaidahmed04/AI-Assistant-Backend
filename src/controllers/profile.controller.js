const prisma = require('../config/db');
const asyncHandler = require('../utils/asyncHandler');

const sanitize = (user) => {
  const { password, ...rest } = user;
  return rest;
};

// GET /api/profile
const getProfile = asyncHandler(async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user.id } });
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.json({ user: sanitize(user) });
});

// PUT /api/profile
const updateProfile = asyncHandler(async (req, res) => {
  const { name, email, avatar } = req.body;

  if (email) {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing && existing.id !== req.user.id) {
      return res.status(409).json({ message: 'Email already in use' });
    }
  }

  const user = await prisma.user.update({
    where: { id: req.user.id },
    data: {
      ...(name !== undefined && { name }),
      ...(email !== undefined && { email }),
      ...(avatar !== undefined && { avatar }),
    },
  });

  res.json({ user: sanitize(user) });
});

// POST /api/profile/avatar
const updateAvatar = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  const fileUrl = `/uploads/${req.file.filename}`;
  const user = await prisma.user.update({
    where: { id: req.user.id },
    data: { avatar: fileUrl },
  });

  res.json({ user: sanitize(user), avatar: fileUrl });
});

module.exports = { getProfile, updateProfile, updateAvatar };
