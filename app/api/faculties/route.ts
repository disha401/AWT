import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getSession } from "@/lib/auth";

export const dynamic = 'force-dynamic';


export async function GET() {
    const faculties = await (prisma as any).faculties.findMany({ orderBy: { name: 'asc' } });
    return NextResponse.json(faculties);
}

export async function POST(request: Request) {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const data = await request.json();

        // 1. Create Faculty Record
        const newFaculty = await (prisma as any).faculties.create({
            data: {
                name: data.name,
                email: data.email,
                department: data.department,
                designation: data.designation
            },
        });

        // 2. Create a linked User account (Default password: password123)
        const hashedPassword = await bcrypt.hash('password123', 10);

        await (prisma as any).users.create({
            data: {
                name: data.name,
                email: data.email,
                password: hashedPassword,
                role: 'FACULTY',
                faculty_id: newFaculty.faculty_id
            }
        });

        return NextResponse.json(newFaculty);
    } catch (error) {
        console.error("Error creating faculty:", error);
        return NextResponse.json({ error: "Failed to create faculty" }, { status: 500 });
    }
}
