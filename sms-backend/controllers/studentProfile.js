const {PrismaClient}= require("../generated/prisma");


const prisma = new PrismaClient();

const studentProfile = async (req, res) => {
  const { id } = req.params;

  try {
    const student = await prisma.students.findUnique({
      where: { id: parseInt(id) },
      include: {
        parents: true,
        classes: true,
        student_subject: {
          include: {
            subject: true  // Include the actual subject details
          }
        }
      }
    });

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json({ student });
  } catch (error) {
    console.error("Error fetching student: ", error);
    res.status(500).json({ error: 'Failed to get student' });
  }
}

module.exports = { studentProfile };
