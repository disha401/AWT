import PageHeader from "@/components/PageHeader";
import AllocationDashboard from "@/components/AllocationDashboard";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export const dynamic = 'force-dynamic';

export default async function AllocationsPage() {
    const session = await getSession();
    if (!session) {
        redirect("/login");
    }

    const { role, faculty_id } = session as any;

    const whereClause: any = {};
    if (role === 'FACULTY' && faculty_id) {
        whereClause.faculty_id = faculty_id;
    }

    const allocations = await (prisma as any).allocations.findMany({
        where: whereClause,
        include: {
            faculty: true,
            resource: true
        },
        orderBy: { start_time: 'desc' }
    });

    const faculties = await (prisma as any).faculties.findMany({ orderBy: { name: 'asc' } });
    const resources = await (prisma as any).resources.findMany({ orderBy: { resource_name: 'asc' } });

    // Serialize dates for client components
    const serializedAllocations = allocations.map((a: any) => ({
        ...a,
        start_time: a.start_time.toISOString(),
        end_time: a.end_time.toISOString(),
    }));

    return (
        <>
            <PageHeader
                title="Allocations"
                subtitle={role === 'FACULTY' ? "My resource requests" : "Assign resources to faculties"}
            />
            <AllocationDashboard
                allocations={JSON.parse(JSON.stringify(serializedAllocations))}
                faculties={JSON.parse(JSON.stringify(faculties))}
                resources={JSON.parse(JSON.stringify(resources))}
                userRole={role}
            />
        </>
    );
}
