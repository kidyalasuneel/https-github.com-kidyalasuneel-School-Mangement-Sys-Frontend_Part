import { prisma } from './src/db/prisma_client_cfg';

async function checkStudents() {
    const studentsWithNoUser = await prisma.student.findMany({
        where: {
            userId: null
        }
    });

    console.log(`Found ${studentsWithNoUser.length} students with null userId`);
    studentsWithNoUser.forEach(s => {
        console.log(`Student ID: ${s.id}, Admission No: ${s.admissionNo}`);
    });

    await prisma.$disconnect();
}

checkStudents();
