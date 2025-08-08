// routes/admin.js
const express = require('express');
const router = express.Router();
const { PrismaClient } = require('../generated/prisma');
const bcrypt = require('bcrypt');
const prisma = new PrismaClient();

// Middleware to check if user is admin
const verifyAdmin = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied' });
  }
  next();
};

// Create a new user
router.post('/create-user', verifyAdmin, async (req, res) => {
  const { username, password, role } = req.body;
  if (!username || !password || !role) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const hashed = await bcrypt.hash(password, 10);

  try {
    const user = await prisma.users.create({
      data: { username, password: hashed, role },
    });
    res.status(201).json(user);
  } catch (err) {
    console.error('Error creating user:', err);
    res.status(500).json({ error: 'Failed to create user' });
  }
});

// Get all users
router.get('/users', verifyAdmin, async (req, res) => {
  const users = await prisma.users.findMany({
    select: { id: true, username: true, role: true }
  });
  res.json(users);
});

module.exports = router;
