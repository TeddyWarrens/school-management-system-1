const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();

// GET /api/summary
const getSummary = async (req, res) => {
  try {
    const totalStudents = await prisma.students.count();
    const totalClasses = await prisma.classes.count();
    const totalSubjects = await prisma.subjects.count();

    res.json({ totalStudents, totalClasses, totalSubjects });
  } catch (error) {
    console.error('Error fetching summary:', error);
    res.status(500).json({ error: 'Failed to fetch summary' });
  }
};


// GET /api/students/recent
const getRecentStudents = async (req, res) => {
  try {
    const students = await prisma.students.findMany({
      orderBy: { created_at: 'desc' },
      take: 10,
      include: {
        classes: true,
      },
    });

    const formatted = students.map((s) => ({
      id: s.id,
      full_name: s.full_name,
      admission_number: s.admission_number,
      class_name: s.classes?.name || 'N/A',
      created_at: s.created_at,
    }));

    res.json(formatted);
  } catch (error) {
    console.error('Error fetching recent students:', error);
    res.status(500).json({ error: 'Failed to fetch recent students' });
  }
};

module.exports = { getSummary, getRecentStudents };
