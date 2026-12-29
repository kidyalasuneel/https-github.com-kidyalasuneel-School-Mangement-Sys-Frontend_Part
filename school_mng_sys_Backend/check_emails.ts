import { prisma } from './src/db/prisma_client_cfg';

async function checkEmails() {
    const students = await prisma.student.findMany({
        include: {
            user: true
        }
    });

    const studentsWithNoEmail = students.filter(s => s.user && !s.user.email);
    console.log(`Students with user but NO email: ${studentsWithNoEmail.length}`);

    studentsWithNoEmail.forEach(s => {
        console.log(`- Student ID: ${s.id}, Admission No: ${s.admissionNo}, User ID: ${s.user?.id}, Phone: ${s.user?.phone}`);
    });

    await prisma.$disconnect();
}

checkEmails();
