import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
    try {
        const feedbacks = await (prisma as any).feedback.findMany({
            include: { resource: true, user: true },
            orderBy: { created_at: 'desc' }
        });
        return NextResponse.json(feedbacks);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch feedback" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const data = await request.json();
        
        if (!data.resource_id || !data.rating || !data.user_id) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const newFeedback = await (prisma as any).feedback.create({
            data: {
                resource_id: parseInt(data.resource_id),
                user_id: parseInt(data.user_id),
                rating: parseInt(data.rating),
                comments: data.comments || null
            }
        });

        return NextResponse.json(newFeedback, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Failed to submit feedback" }, { status: 500 });
    }
}
