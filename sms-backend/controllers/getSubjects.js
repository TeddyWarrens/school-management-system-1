const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();


const getSubjects = async (req, res) => {
  const subjects = await prisma.subjects.findMany();
  res.json(subjects);
};

module.exports = { getSubjects };
