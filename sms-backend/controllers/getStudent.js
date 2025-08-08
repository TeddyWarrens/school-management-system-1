const {PrismaClient}= require("../generated/prisma");


const prisma = new PrismaClient();

//Get all students
//Includes class, parent and marks details
const getAllStudents =async (req,res)=>{
    try{
        const students = await prisma.students.findMany({
            include: {
                classes: true,
                parents: true,
                marks: true
            }
        });

        return res.status(200).json(students);
    }catch(error){
        console.error("Error fetching students:", error.message);
        return res.status(500).json({error: 'Internal server error'});
    }
}


//Get student records grouped by class
//Returns only 10 students per class
const getStudentsGroupedByClass = async (req, res) => {
  try {
    const classes = await prisma.classes.findMany({
      include: {
        students: {
          take: 10, // Return only 10 students per class
          orderBy: { created_at: 'desc' },
          include: {
            parents: true,
          },
        },
      },
    });

    res.json(classes);
  } catch (error) {
    console.error("Error fetching students by class:", error);
    res.status(500).json({ error: "Failed to fetch grouped students" });
  }
};

const getStudentsByClass=async (req,res)=>{
  const classId = parseInt(req.params.classId);

  try{
    const students =await prisma.students.findMany({
      where:{class_id: classId},
      include:{
        parents:true,
        classes:true
      }
    });

    res.status(200).json({students})
  } catch(error){
    console.error("Error fetching students by class:", error.message);
    res.status(500).json({error: 'Failed to fetch students'});
  }
}


module.exports={ getAllStudents, getStudentsGroupedByClass, getStudentsByClass };