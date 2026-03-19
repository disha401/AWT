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
        if (!session || (session.role !== 'ADMIN' && session.role !== 'APPROVER')) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        const id = parseInt(params.id);
        const { status } = await request.json();

        if (!['APPROVED', 'REJECTED', 'PENDING'].includes(status)) {
            return NextResponse.json({ error: "Invalid status" }, { status: 400 });
        }

        const updatedAllocation = await (prisma as any).allocations.update({
            where: { allocation_id: id },
            data: { status }
        });

        return NextResponse.json(updatedAllocation);
    } catch (error) {
        console.error("Update Allocation Error:", error);
        return NextResponse.json({ error: "Failed to update allocation" }, { status: 500 });
    }
}
