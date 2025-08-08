const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();

// Get all classes with student count
const getAllClasses = async (req, res) => {
  try {
    const classes = await prisma.classes.findMany({
      include: {
        students: true,
      },
    });

    const classList = classes.map((cls) => ({
      id: cls.id,
      name: cls.name,
      studentCount: cls.students.length,
    }));

    res.json(classList);
  } catch (err) {
    console.error('Error fetching classes:', err);
    res.status(500).json({ error: 'Failed to fetch classes' });
  }
};

// Create a new class
const createClass = async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'Class name required' });

  trimmedName =name.trim().toUpperCase();

  try {

    // Check if class already exists
    const existing=await prisma.classes.findFirst({
      where:{name:trimmedName},
    });

    if(existing){
      return res.status(400).json({error: 'Class already exists'})
    }
    const newClass = await prisma.classes.create({
      data: { name: trimmedName },
    });

    res.status(201).json(newClass);
    
  } catch (err) {
    console.error('Error creating class:', err);
    res.status(500).json({ error: 'Failed to create class' });
  }
};

module.exports = { getAllClasses, createClass };
