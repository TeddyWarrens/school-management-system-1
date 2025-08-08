const express= require('express');

const {addStudent}= require('../controllers/addStudent')
const {getAllStudents,getStudentsGroupedByClass,getStudentsByClass}= require('../controllers/getStudent');   
const {getSummary, getRecentStudents}=require('../controllers/dashboardController');
const {getAllClasses, createClass} = require('../controllers/classController');
const {getSubjects} = require('../controllers/getSubjects');
const { studentProfile } = require('../controllers/studentProfile');

const router =express.Router();

//Get summary of students
router.get('/summary',getSummary);

//get recent students
router.get('/recent',getRecentStudents);

//Get all students
router.get('/',getAllStudents);

//Get students grouped by class
router.get('/by-class',getStudentsGroupedByClass);

//Add a new student
router.post('/',addStudent);

//Get all classes
router.get('/classes',getAllClasses);

//Create a new class
router.post('/classes',createClass);

//get all subjects
router.get('/subjects',getSubjects);


//get students by class
router.get('/class/:classId',getStudentsByClass);

router.get('/student/:id',studentProfile)


module.exports=router;