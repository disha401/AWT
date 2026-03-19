import PageHeader from "@/components/PageHeader";
import MaintenanceDashboard from "@/components/MaintenanceDashboard";
import prisma from "@/lib/prisma";

export const dynamic = 'force-dynamic';

export default async function MaintenancePage() {
    const maintenanceTasks = await (prisma as any).maintenance.findMany({
        include: {
            resource: true,
            assigned_to: true
        },
        orderBy: { scheduled_date: 'asc' }
    });

    const resources = await (prisma as any).resources.findMany();
    // Assuming staff handles maintenance, or admins
    const users = await (prisma as any).users.findMany({
        where: { role: { in: ['ADMIN', 'APPROVER', 'STAFF'] } },
        select: { user_id: true, name: true, role: true }
    });

    return (
        <>
            <PageHeader
                title="Maintenance"
                subtitle="Track lifecycles, repairs, and scheduled upkeep"
            />
            <MaintenanceDashboard 
                tasks={maintenanceTasks} 
                resources={resources} 
                users={users} 
            />
        </>
    );
}
