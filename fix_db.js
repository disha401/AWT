const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
    const user = await prisma.users.findUnique({ where: { email: 'faculty@gmail.com' } });
    if (user && !user.faculty_id) {
        const faculty = await prisma.faculties.create({
            data: {
                name: 'Default Faculty',
                email: 'faculty@gmail.com',
                department: 'General',
                designation: 'Faculty',
            }
        });
        await prisma.users.update({
            where: { email: 'faculty@gmail.com' },
            data: { faculty_id: faculty.faculty_id }
        });
        console.log('Linked faculty@gmail.com to new faculty record:', faculty.faculty_id);
    } else {
        console.log('User already linked or not found');
    }
}
main().finally(() => prisma.$disconnect());
