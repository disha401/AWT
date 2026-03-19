import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()
async function main() {
    console.log("Users:", await prisma.users.findMany({ include: { faculty: true } }));
    console.log("Faculties:", await prisma.faculties.findMany());
}
main().finally(() => prisma.$disconnect());
