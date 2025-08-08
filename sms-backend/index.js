const express = require('express');
const cors= require('cors');
const studentRoutes = require('./routes/studentRoute');
const authRoutes = require('./routes/auth');
const verifyToken = require('./middleware/auth');
const adminRoutes = require('./routes/admin');
// const { PrismaClient } = require('./generated/prisma');
// const bcrypt = require('bcrypt');

// const prisma = new PrismaClient();
require('dotenv').config();

const app=express();
//Set up middle ware
app.use(cors()); //Allow  cross-origin requests
app.use(express.json()); //Parse incoming JSON requests 


app.use('/api/auth', authRoutes);
app.use('/api/students',studentRoutes);

app.use('/api/admin', verifyToken, adminRoutes);


// Protected routes 

app.get('/api/protected', verifyToken, (req, res) => {
  res.json({ message: 'This is a protected route', user: req.user });
});

const PORT =process.env.PORT|| 5000;
//Check whether server is running
app.listen(PORT,()=>{
    console.log(`Sever running on port ${PORT}`)
})


// async function createAdmin() {
//   const hashed = await bcrypt.hash('admin123', 10);

//   try {
//     const user = await prisma.user.create({
//       data: {
//         username: 'admin',
//         password: hashed,
//         role: 'admin',
//       },
//     });

//     console.log('Admin created:', user);
//   } catch (err) {
//     console.error('Error:', err.message);
//   }
// }

// createAdmin(); // <--