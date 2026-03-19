// import { PrismaClient } from '@prisma/client'

// const prismaClientSingleton = () => {
//     return new PrismaClient()
// }

// declare global {
//     var prismaGlobal: undefined | ReturnType<typeof prismaClientSingleton>
// }

// const prisma = globalThis.prismaGlobal ?? prismaClientSingleton()

// export default prisma

// if (process.env.NODE_ENV !== 'production') globalThis.prismaGlobal = prisma

import { PrismaClient } from '@prisma/client'

declare global {
    // eslint-disable-next-line no-var
    var prismaGlobal: PrismaClient | undefined;
}

const prisma: PrismaClient = global.prismaGlobal ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
    global.prismaGlobal = prisma;
}

export { prisma }
export default prisma