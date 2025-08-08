const { PrismaClient } = require('../generated/prisma');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function createAdmin() {
  const hashed = await bcrypt.hash('admin#2025!', 10);

  try {
    const user = await prisma.users.create({
      data: {
        username: 'admin',
        password: hashed,
        role: 'admin',
      },
    });

    console.log('Admin user created:', user);
  } catch (err) {
    console.error('Error creating admin:', err.message);
  } finally {
    await prisma.$disconnect();
  }
}

createAdmin();
