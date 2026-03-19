import PageHeader from "@/components/PageHeader";
import BuildingDashboard from "@/components/BuildingDashboard";
import prisma from "@/lib/prisma";

export const dynamic = 'force-dynamic';

export default async function BuildingsPage() {
    const buildings = await (prisma as any).buildings.findMany({
        orderBy: { building_name: 'asc' }
    });

    return (
        <>
            <PageHeader
                title="Buildings"
                subtitle="Manage campus buildings and floors"
            />
            <BuildingDashboard buildings={buildings} />
        </>
    );
}
