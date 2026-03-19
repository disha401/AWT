import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
    try {
        const tasks = await (prisma as any).maintenance.findMany({
            include: { resource: true, assigned_to: true },
            orderBy: { scheduled_date: 'asc' }
        });
        return NextResponse.json(tasks);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch maintenance tasks" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const data = await request.json();
        
        if (!data.maintenance_type || !data.scheduled_date || !data.status || !data.resource_id) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const newTask = await (prisma as any).maintenance.create({
            data: {
                maintenance_type: data.maintenance_type,
                scheduled_date: new Date(data.scheduled_date),
                status: data.status,
                notes: data.notes || null,
                resource_id: parseInt(data.resource_id),
                assigned_to_id: data.assigned_to_id ? parseInt(data.assigned_to_id) : null,
            }
        });

        return NextResponse.json(newTask, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Failed to create maintenance task" }, { status: 500 });
    }
}
