const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function testCRUD() {
    try {
        console.log("1. Creating faculty...");
        const newFac = await prisma.faculties.create({
            data: {
                name: 'Test Faculty',
                email: 'testfac@domain.com',
                department: 'Testing',
                designation: 'Tester'
            }
        });
        console.log("Created:", newFac);

        console.log("2. Updating faculty...");
        const updatedFac = await prisma.faculties.update({
            where: { faculty_id: newFac.faculty_id },
            data: { department: 'QA' }
        });
        console.log("Updated:", updatedFac);

        console.log("3. Deleting faculty...");
        await prisma.faculties.delete({
            where: { faculty_id: newFac.faculty_id }
        });
        console.log("Deleted successfully.");

    } catch (e) {
        console.error("CRUD Test Error:", e);
    } finally {
        await prisma.$disconnect();
    }
}
testCRUD();
