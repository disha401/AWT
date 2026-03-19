import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";

export const dynamic = 'force-dynamic';


export async function PATCH(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const session = await getSession();
        if (!session || (session.role !== 'ADMIN' && session.role !== 'APPROVER' && session.role !== 'FACULTY')) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        const id = parseInt(params.id);
        const data = await request.json();

        const updatedFaculty = await (prisma as any).faculties.update({
            where: { faculty_id: id },
            data: {
                name: data.name,
                email: data.email,
                department: data.department,
                designation: data.designation
            }
        });

        // Also update the linked user's name and email if applicable
        await (prisma as any).users.updateMany({
            where: { faculty_id: id },
            data: {
                name: data.name,
                email: data.email
            }
        });

        return NextResponse.json(updatedFaculty);
    } catch (error) {
        console.error("Update Faculty Error:", error);
        return NextResponse.json({ error: "Failed to update faculty" }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const session = await getSession();
        if (!session || (session.role !== 'ADMIN' && session.role !== 'APPROVER' && session.role !== 'FACULTY')) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        const id = parseInt(params.id);

        // First, check if there are allocations, and either delete them or prevent deletion
        // We will cascade delete allocations to allow faculty deletion
        await (prisma as any).allocations.deleteMany({
            where: { faculty_id: id }
        });

        // Update any users linked to this faculty to have null faculty_id
        await (prisma as any).users.updateMany({
            where: { faculty_id: id },
            data: { faculty_id: null }
        });

        // Now we can safely delete the faculty
        await (prisma as any).faculties.delete({
            where: { faculty_id: id }
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Delete Faculty Error:", error);
        return NextResponse.json({ error: "Failed to delete faculty" }, { status: 500 });
    }
}
