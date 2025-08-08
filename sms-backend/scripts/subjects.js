const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();

const subjects = [
  { name: 'Mathematics' },
  { name: 'English' },
  { name: 'Biology' },
  { name: 'Chemistry' },
  { name: 'Physics' },
  { name: 'History' },
  { name: 'Geography' },
  { name: 'Computer Science' },
  { name: 'Physical Education' },
  { name: 'Fine Art' },
  { name: 'Music' },
  { name: 'Economics' },
  { name: 'Commerce' },
  { name: 'Political Science' },
    { name: 'French' },
    { name: 'Kiswahili' },
    { name: 'Luganda' },
    { name: 'Lusoga' },
    { name: 'Literature' },
    {name: 'Agriculture'}
];

async function seedSubjects() {
  try {
    await prisma.subjects.createMany({
      data: subjects,
      skipDuplicates: true, // Skips if name already exists
    });
    console.log('Subjects seeded successfully.');
  } catch (err) {
    console.error('Seeding error:', err.message);
  } finally {
    await prisma.$disconnect();
  }
}

seedSubjects();
