import { prisma } from './src/db/prisma_client_cfg';

async function auditStudents() {
    const students = await prisma.student.findMany({
        include: {
            user: true
        }
    });

    console.log(`Total Students: ${students.length}`);

    const invalidStudents = students.filter(s => !s.user);
    console.log(`Students with NULL user: ${invalidStudents.length}`);

    invalidStudents.forEach(s => {
        console.log(`- ID: ${s.id}, Admission No: ${s.admissionNo}`);
    });

    await prisma.$disconnect();
}

auditStudents();
