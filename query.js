const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
    console.log(JSON.stringify(await prisma.users.findMany({ include: { faculty: true } }), null, 2));
    console.log(JSON.stringify(await prisma.faculties.findMany(), null, 2));
}
main().finally(() => prisma.$disconnect());
