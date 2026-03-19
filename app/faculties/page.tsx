import PageHeader from "@/components/PageHeader";
import FacultyDashboard from "@/components/FacultyDashboard";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";

// Force dynamic rendering to ensure fresh data
export const dynamic = 'force-dynamic';

export default async function FacultiesPage() {
    const session = await getSession();
    const userRole = session?.role || 'USER';

    const faculties = await (prisma as any).faculties.findMany({
        orderBy: {
            name: 'asc'
        }
    });

    return (
        <>
            <PageHeader
                title="Faculty Management"
                subtitle="Manage and view all faculty members details"
            />

            <FacultyDashboard
                faculties={JSON.parse(JSON.stringify(faculties))}
                userRole={userRole}
            />
        </>
    );
}

