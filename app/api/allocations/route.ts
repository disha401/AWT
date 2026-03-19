import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";

export const dynamic = 'force-dynamic';


export async function GET() {
    try {
        const allocations = await (prisma as any).allocations.findMany({
            include: {
                faculty: true,
                resource: true
            },
            orderBy: { start_time: 'desc' }
        });
        return NextResponse.json(allocations);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch allocations" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const data = await request.json();
        let { faculty_id, resource_id, start_time, end_time } = data;

        // If faculty, override faculty_id with their own
        if (session.role === 'FACULTY') {
            faculty_id = session.faculty_id;
        }

        if (!faculty_id || isNaN(parseInt(faculty_id))) {
            return NextResponse.json({
                error: "Invalid or missing faculty ID. Please ensure your user account is linked to a faculty profile."
            }, { status: 400 });
        }

        if (!resource_id || isNaN(parseInt(resource_id))) {
            return NextResponse.json({ error: "Invalid or missing resource ID" }, { status: 400 });
        }

        const start = new Date(start_time);
        const end = new Date(end_time);

        if (isNaN(start.getTime()) || isNaN(end.getTime())) {
            return NextResponse.json({ error: "Invalid start or end time" }, { status: 400 });
        }

        if (start >= end) {
            return NextResponse.json({ error: "End time must be after start time" }, { status: 400 });
        }

        // Check for conflicts only with APPROVED allocations
        const conflict = await (prisma as any).allocations.findFirst({
            where: {
                resource_id: parseInt(resource_id),
                status: 'APPROVED',
                OR: [
                    {
                        start_time: { lt: end },
                        end_time: { gt: start }
                    }
                ]
            }
        });

        if (conflict) {
            return NextResponse.json({ error: "Resource is already allocated during this time slot" }, { status: 409 });
        }

        const newAllocation = await (prisma as any).allocations.create({
            data: {
                faculty_id: parseInt(faculty_id),
                resource_id: parseInt(resource_id),
                start_time: start,
                end_time: end,
                status: 'PENDING'
            },
            include: {
                faculty: true,
                resource: true
            }
        });

        return NextResponse.json(newAllocation);
    } catch (error: any) {
        console.error("Allocation Create Error:", error);
        return NextResponse.json({ error: "Failed to create allocation", details: error.message }, { status: 500 });
    }
}
