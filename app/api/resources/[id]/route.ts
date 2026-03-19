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
        const data = await request.json();

        const updatedResource = await (prisma as any).resources.update({
            where: { resource_id: id },
            data: {
                resource_name: data.resource_name,
                resource_type: data.resource_type,
                status: data.status
            }
        });

        return NextResponse.json(updatedResource);
    } catch (error) {
        console.error("Update Resource Error:", error);
        return NextResponse.json({ error: "Failed to update resource" }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const session = await getSession();
        if (!session || (session.role !== 'ADMIN' && session.role !== 'APPROVER')) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        const id = parseInt(params.id);

        await (prisma as any).allocations.deleteMany({
            where: { resource_id: id }
        });

        await (prisma as any).resources.delete({
            where: { resource_id: id }
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Delete Resource Error:", error);
        return NextResponse.json({ error: "Failed to delete resource" }, { status: 500 });
    }
}
