const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
    console.log('--- Starting Seed Script ---');

    // 🔐 Hash password
    const hashedPassword = await bcrypt.hash('123456', 10);

    // 👤 USERS
    console.log('Creating users...');
    const admin = await prisma.users.upsert({
        where: { email: 'admin@example.com' },
        update: {},
        create: {
            name: "Admin User",
            email: "admin@example.com",
            role: "ADMIN",
            password: hashedPassword
        }
    });

    const faculty = await prisma.users.upsert({
        where: { email: 'faculty@example.com' },
        update: {},
        create: {
            name: "Faculty User",
            email: "faculty@example.com",
            role: "FACULTY",
            password: hashedPassword
        }
    });

    const staff = await prisma.users.upsert({
        where: { email: 'staff@example.com' },
        update: {},
        create: {
            name: "Maintenance Staff",
            email: "staff@example.com",
            role: "STAFF",
            password: hashedPassword
        }
    });

    // 🏷 RESOURCE TYPES
    console.log('Creating resource types...');
    const classroomType = await prisma.resource_types.upsert({
        where: { resource_type_id: 1 }, // Assuming ID 1 for Classroom
        update: { type_name: "Classroom" },
        create: { type_name: "Classroom" }
    });

    const labType = await prisma.resource_types.upsert({
        where: { resource_type_id: 2 }, // Assuming ID 2 for Laboratory
        update: { type_name: "Laboratory" },
        create: { type_name: "Laboratory" }
    });

    // 🏢 BUILDINGS
    console.log('Creating buildings...');
    const buildingA = await prisma.buildings.upsert({
        where: { building_id: 1 },
        update: {
            building_name: "Engineering Block",
            building_number: "A1",
            total_floors: 5
        },
        create: {
            building_name: "Engineering Block",
            building_number: "A1",
            total_floors: 5
        }
    });

    // 🏫 RESOURCES
    console.log('Creating resources...');
    const classroom101 = await prisma.resources.upsert({
        where: { resource_id: 1 },
        update: {
            resource_name: "Classroom 101",
            floor_number: 1,
            description: "First year classroom",
            resource_type_id: classroomType.resource_type_id,
            building_id: buildingA.building_id
        },
        create: {
            resource_name: "Classroom 101",
            floor_number: 1,
            description: "First year classroom",
            resource_type_id: classroomType.resource_type_id,
            building_id: buildingA.building_id
        }
    });

    const lab201 = await prisma.resources.upsert({
        where: { resource_id: 2 },
        update: {
            resource_name: "Computer Lab 201",
            floor_number: 2,
            description: "Programming Lab",
            resource_type_id: labType.resource_type_id,
            building_id: buildingA.building_id
        },
        create: {
            resource_name: "Computer Lab 201",
            floor_number: 2,
            description: "Programming Lab",
            resource_type_id: labType.resource_type_id,
            building_id: buildingA.building_id
        }
    });

    // ⚙ FACILITIES
    console.log('Creating facilities...');
    const facilitiesData = [
        { facility_name: "Projector", details: "HD Projector", resource_id: classroom101.resource_id },
        { facility_name: "Air Conditioner", details: "1.5 Ton AC", resource_id: classroom101.resource_id },
        { facility_name: "40 Computers", details: "i5 12th Gen Systems", resource_id: lab201.resource_id }
    ];

    for (const facility of facilitiesData) {
        await prisma.facilities.create({ data: facility });
    }

    // 🧰 MAINTENANCE
    console.log('Creating maintenance tasks...');
    await prisma.maintenance.create({
        data: {
            maintenance_type: "Electrical Check",
            scheduled_date: new Date(),
            status: "PENDING",
            notes: "Check wiring and switches",
            resource_id: classroom101.resource_id,
            assigned_to_id: staff.user_id
        }
    });

    // 📅 BOOKINGS
    console.log('Creating bookings...');
    await prisma.bookings.create({
        data: {
            start_datetime: new Date(),
            end_datetime: new Date(Date.now() + 2 * 60 * 60 * 1000), // +2 hours
            status: "APPROVED",
            resource_id: classroom101.resource_id,
            user_id: faculty.user_id,
            approver_id: admin.user_id
        }
    });

    // 🗄 CUPBOARDS
    console.log('Creating cupboards...');
    const cupboard1 = await prisma.cupboards.upsert({
        where: { cupboard_id: 1 },
        update: {
            cupboard_name: "Storage Cupboard A",
            total_shelves: 3,
            resource_id: lab201.resource_id
        },
        create: {
            cupboard_name: "Storage Cupboard A",
            total_shelves: 3,
            resource_id: lab201.resource_id
        }
    });

    // 📚 SHELVES
    console.log('Creating shelves...');
    const shelvesData = [
        { shelf_number: 1, capacity: 20, description: "Top Shelf", cupboard_id: cupboard1.cupboard_id },
        { shelf_number: 2, capacity: 30, description: "Middle Shelf", cupboard_id: cupboard1.cupboard_id },
        { shelf_number: 3, capacity: 25, description: "Bottom Shelf", cupboard_id: cupboard1.cupboard_id }
    ];

    for (const shelf of shelvesData) {
        await prisma.shelves.create({ data: shelf });
    }

    console.log("✅ Database seeded successfully!");
}

main()
    .catch((e) => {
        console.error('Error during seeding:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
