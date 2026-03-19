import PageHeader from "@/components/PageHeader";
import ResourceDashboard from "@/components/ResourceDashboard";
import prisma from "@/lib/prisma";

export const dynamic = 'force-dynamic';

export default async function ResourcesPage() {
    const resources = await (prisma as any).resources.findMany({
        orderBy: { resource_name: 'asc' }
    });

    return (
        <>
            <PageHeader
                title="Resources"
                subtitle="Manage college resources"
            />
            <ResourceDashboard resources={resources} />
        </>
    );
}
