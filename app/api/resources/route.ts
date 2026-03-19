import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const resources = await (prisma as any).resources.findMany({
            orderBy: { resource_name: 'asc' }
        });
        return NextResponse.json(resources);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch resources" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const data = await request.json();
        const newResource = await (prisma as any).resources.create({
            data: {
                resource_name: data.resource_name,
                resource_type: data.resource_type || "General",
                status: "Available",
            },
        });
        return NextResponse.json(newResource);
    } catch (error) {
        console.error("Error creating resource:", error);
        return NextResponse.json({ error: "Failed to create resource" }, { status: 500 });
    }
}
