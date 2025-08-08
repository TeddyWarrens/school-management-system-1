const {PrismaClient}= require("../generated/prisma");


const prisma = new PrismaClient();

const addStudent= async(req,res)=>{
    const {
        full_name, 
        gender, 
        date_of_birth, 
        class_id,
        subject_ids=[], 
        parent
    }=req.body
    
    const {
        full_name: parent_name, 
        phone_number, 
        email, 
        address, 
        relationship
    }=parent || {};


    //Check to ensure all student details are provided
    if(!full_name  || !gender ||!date_of_birth || !class_id || !parent){
        return res.status(400).json({error: 'All student details required'});
        
    }
    console.log({
    full_name,
    gender,
    date_of_birth,
    class_id,
    parent
});

    //All parent fields must be provided
    if(!parent_name || !phone_number || !email || !address || !relationship){
        return res.status(400).json({error: 'Parent details required'});
    }

    try{
            // Auto-generate admission_number: ADM + YY + padded count
            const currentYear = new Date().getFullYear().toString().slice(-2); // '25' for 2025

            const studentCount = await prisma.students.count({
            where: {
                created_at: {
                gte: new Date(`${new Date().getFullYear()}-01-01`),
                lt: new Date(`${new Date().getFullYear() + 1}-01-01`)
                }
            }
            });

            const paddedNumber = String(studentCount + 1).padStart(2, '0');
            const admission_number = `ADM${currentYear}${paddedNumber}`;
        const existingStudent= await prisma.students.findUnique({
            where:{
                admission_number
            }
        })

        if(existingStudent){
            return res.status(400).json({error: 'Student already exists!'});
        }

        const existingParent=await prisma.parents.findFirst({
            where:{
                full_name: parent_name,
                email,
            },
        });

        let parentId;

        if(existingParent){
            parentId=existingParent.id;
        }
        else{

             const createdParent =await prisma.parents.create({
            data: {
                full_name: parent_name,
                phone_number,
                email,
                address,
                relationship
            }
        });
         parentId = createdParent.id;
        }

            
       
        //Create new student record
        const newStudent =await prisma.students.create({
            data:{
                full_name,
                admission_number,
                gender,
                date_of_birth: new Date(date_of_birth),
                class_id,  
                parent_id: parentId
            }
        });

        if(subject_ids && subject_ids.length > 0){
            const subjectLinks=subject_ids.map((subject_id)=>({
                student_id:newStudent.id,
                subject_id,
            }));

            // Create links between student and subjects
            await prisma.student_subject.createMany({
                data: subjectLinks,
                skipDuplicates: true, // Skip duplicates if any
            });
        }

        res.status(201).json({student: newStudent, admission_number: newStudent.admission_number,});
        console.log("Student registerd successfully");
        
    }catch(error){
        console.error("Error registering student: ", error.message);
    res.status(500).json({error: "Could not register student"})  
  }
}
module.exports={addStudent};

