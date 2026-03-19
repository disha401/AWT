import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
    try {
        const buildings = await (prisma as any).buildings.findMany({
            orderBy: { building_name: 'asc' }
        });
        return NextResponse.json(buildings);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch buildings" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const data = await request.json();
        
        if (!data.building_name || !data.building_number || !data.total_floors) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const newBuilding = await (prisma as any).buildings.create({
            data: {
                building_name: data.building_name,
                building_number: data.building_number,
                total_floors: parseInt(data.total_floors)
            }
        });

        return NextResponse.json(newBuilding, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Failed to create building" }, { status: 500 });
    }
}
