import PageHeader from "@/components/PageHeader";
import FeedbackDashboard from "@/components/FeedbackDashboard";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export const dynamic = 'force-dynamic';

export default async function FeedbackPage() {
    const session = await getSession();
    if (!session) {
        redirect("/login");
    }

    const feedbacks = await (prisma as any).feedback.findMany({
        include: {
            resource: true,
            user: true
        },
        orderBy: { created_at: 'desc' }
    });

    const resources = await (prisma as any).resources.findMany();

    return (
        <>
            <PageHeader
                title="Feedback & Reviews"
                subtitle="Submit feedback on resources or view aggregated reports"
            />
            <FeedbackDashboard 
                feedbacks={feedbacks} 
                resources={resources} 
                currentUser={session}
            />
        </>
    );
}
