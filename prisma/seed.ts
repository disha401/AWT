// import { PrismaClient } from '@prisma/client'

// const prisma = new PrismaClient()

// async function main() {
//     console.log('Seeding database...')

//     // Clear existing data
//     try {
//         console.log('Deleting existing allocations...');
//         const deletedAllocations = await prisma.allocations.deleteMany();
//         console.log(`Deleted ${deletedAllocations.count} allocations`);

//         console.log('Deleting existing resources...');
//         const deletedResources = await prisma.resources.deleteMany();
//         console.log(`Deleted ${deletedResources.count} resources`);

//         console.log('Deleting existing faculties...');
//         const deletedFaculties = await prisma.faculties.deleteMany();
//         console.log(`Deleted ${deletedFaculties.count} faculties`);
//     } catch (e) {
//         console.error('Error deleting data:', e);
//     }

//     // Create Faculties
//     const faculty1 = await prisma.faculties.create({
//         data: {
//             name: 'Arjun Bala',
//             email: 'arjun.bala@university.edu',
//             department: 'Computer Science',
//             designation: 'Professor',
//             status: 'Active',
//         },
//     });

//     const faculty2 = await prisma.faculties.create({
//         data: {
//             name: 'Jayesh Vagadiya',
//             email: 'jayesh.vagadiya@university.edu',
//             department: 'Computer Science',
//             designation: 'Assistant Professor',
//             status: 'Active',
//         },
//     });

//     await prisma.faculties.createMany({
//         data: [
//             { name: 'Krunal Vyas', email: 'krunal.vyas@university.edu', department: 'IT', designation: 'HOD', status: 'Active' },
//             { name: 'Mehuli Domadiya', email: 'mehuli.domadiya@university.edu', department: 'Computer Science', designation: 'Lecturer', status: 'Active' },
//             { name: 'Payal Kanjiya', email: 'payal.kanjiya@university.edu', department: 'Computer Science', designation: 'Lecturer', status: 'Active' },
//             { name: 'Samir Kariya', email: 'samir.kariya@university.edu', department: 'IT', designation: 'Assistant Professor', status: 'Active' },
//             { name: 'Dixita Kagathara', email: 'dixita.kagathara@university.edu', department: 'IT', designation: 'Lecturer', status: 'Active' },
//         ]
//     });

//     // Create Resources
//     const resourcesToCreate = [];
//     const floors = [1, 2, 3];

//     for (const floor of floors) {
//         for (let i = 1; i <= 6; i++) {
//             resourcesToCreate.push({
//                 resource_name: `Lab ${floor}0${i}`,
//                 resource_type: 'Lab',
//                 status: 'Available',
//             });
//         }
//     }

//     // Add some initial resources for allocation linking
//     const createdResources = [];
//     for (const res of resourcesToCreate) {
//         const r = await prisma.resources.create({ data: res });
//         createdResources.push(r);
//     }

//     console.log(`Created ${createdResources.length} new resources:`, createdResources.map(r => r.resource_name).join(', '));

//     // Use specific resources for allocations
//     const resource1 = createdResources[0]; // Lab 101
//     const resource2 = createdResources[6]; // Lab 201 ideally, but just picking 7th

//     // Create Allocations
//     if (resource1) {
//         await prisma.allocations.create({
//             data: {
//                 faculty_id: faculty1.faculty_id,
//                 resource_id: resource1.resource_id,
//                 start_time: new Date('2026-02-01T10:00:00Z'),
//                 end_time: new Date('2026-02-01T12:00:00Z'),
//             },
//         });
//     }

//     if (resource2) {
//         await prisma.allocations.create({
//             data: {
//                 faculty_id: faculty2.faculty_id,
//                 resource_id: resource2.resource_id,
//                 start_time: new Date('2026-02-02T14:00:00Z'),
//                 end_time: new Date('2026-02-02T16:00:00Z'),
//             },
//         });
//     }

//     console.log('Seed data created successfully');
// }

// main()
//     .then(async () => {
//         await prisma.$disconnect()
//     })
//     .catch(async (e) => {
//         console.error(e)
//         await prisma.$disconnect()
//         process.exit(1)
//     })
