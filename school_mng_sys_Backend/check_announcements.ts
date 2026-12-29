import { prisma } from './src/db/prisma_client_cfg';

async function main() {
  console.log('--- CHECKING ANNOUNCEMENTS ---');
  
  const announcements = await prisma.announcement.findMany({
    include: {
      author: true
    }
  });

  if (announcements.length === 0) {
    console.log('No announcements found in database.');
  } else {
    announcements.forEach(a => {
      console.log(`ID: ${a.id}, Title: ${a.title}, Priority: ${a.priority}, TargetRole: ${a.targetRole}, TargetGrade: ${a.targetGradeLevelId}, Expires: ${a.expiresAt}`);
    });
  }
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
