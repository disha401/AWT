import { PrismaClient } from './app/generated/prisma/client'

const prisma = new PrismaClient()

async function main() {
    const resources = await (prisma as any).resources.findMany();
    console.log('Total resources:', resources.length);
    resources.forEach((r: any) => console.log(r.resource_name, r.resource_type));
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
