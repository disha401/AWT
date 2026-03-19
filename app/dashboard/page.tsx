import prisma from "@/lib/prisma";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import RecentAllocations from "@/components/RecentAllocations";

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
    const session = await getSession();
    if (!session) {
        redirect("/login");
    }

    const totalFaculties = await (prisma as any).faculties.count();
    const totalResources = await (prisma as any).resources.count();

    const now = new Date();

    // Define base filters
    const isFaculty = session.role === 'FACULTY';
    const facultyId = session.faculty_id;

    // Active Allocations Count
    // If faculty, only count THEIR active allocations
    const activeAllocationsWhere: any = {
        start_time: { lte: now },
        end_time: { gte: now },
        status: 'APPROVED'
    };

    if (isFaculty && facultyId) {
        activeAllocationsWhere.faculty_id = facultyId;
    }

    const activeAllocationsCount = await (prisma as any).allocations.count({
        where: activeAllocationsWhere
    });

    // Recent Allocations
    // If faculty, only show THEIR allocations
    const recentAllocationsWhere: any = {};
    if (isFaculty && facultyId) {
        recentAllocationsWhere.faculty_id = facultyId;
    }

    const recentAllocationsData = await (prisma as any).allocations.findMany({
        where: recentAllocationsWhere,
        take: 5,
        orderBy: { created_at: 'desc' },
        include: {
            faculty: true,
            resource: true
        }
    });

    const resourcesByType = await (prisma as any).resources.groupBy({
        by: ['resource_type'],
        _count: {
            resource_id: true
        }
    });

    // Pending Requests Count
    // If faculty, only show THEIR pending requests
    const pendingRequestsWhere: any = { status: 'PENDING' };
    if (isFaculty && facultyId) {
        pendingRequestsWhere.faculty_id = facultyId;
    }

    const pendingRequestsCount = await (prisma as any).allocations.count({
        where: pendingRequestsWhere
    });


    const utilizationRate = totalResources > 0
        ? Math.round((activeAllocationsCount / totalResources) * 100)
        : 0;

    return (
        <div className="container-fluid">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold mb-1">Dashboard Overview</h2>
                    <p className="text-muted">Welcome back, {session.name || 'User'}</p>
                </div>
                <div>
                    <Link href="/allocations" className="btn btn-primary d-flex align-items-center gap-2">
                        <i className="bi bi-plus-lg"></i>
                        <span>{session.role === 'FACULTY' ? 'New Request' : 'New Allocation'}</span>
                    </Link>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="row g-4 mb-4">
                <div className="col-md-6 col-lg-3">
                    <div className="card h-100 p-3 shadow-sm border-0">
                        <div className="d-flex justify-content-between align-items-start">
                            <div>
                                <p className="text-muted mb-1 text-uppercase fw-semibold" style={{ fontSize: '0.8rem' }}>Total Faculties</p>
                                <h3 className="fw-bold mb-0">{totalFaculties}</h3>
                            </div>
                            <div className="bg-primary bg-opacity-10 p-2 rounded">
                                <i className="bi bi-people text-primary fs-4"></i>
                            </div>
                        </div>
                        <div className="mt-3 d-flex align-items-center text-success" style={{ fontSize: '0.9rem' }}>
                            <i className="bi bi-arrow-up-short fs-5"></i>
                            <span>Real-time data</span>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 col-lg-3">
                    <div className="card h-100 p-3 shadow-sm border-0">
                        <div className="d-flex justify-content-between align-items-start">
                            <div>
                                <p className="text-muted mb-1 text-uppercase fw-semibold" style={{ fontSize: '0.8rem' }}>Total Resources</p>
                                <h3 className="fw-bold mb-0">{totalResources}</h3>
                            </div>
                            <div className="bg-success bg-opacity-10 p-2 rounded">
                                <i className="bi bi-box-seam text-success fs-4"></i>
                            </div>
                        </div>
                        <div className="mt-3 d-flex align-items-center text-success" style={{ fontSize: '0.9rem' }}>
                            <i className="bi bi-arrow-up-short fs-5"></i>
                            <span>Available now</span>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 col-lg-3">
                    <div className="card h-100 p-3 shadow-sm border-0">
                        <div className="d-flex justify-content-between align-items-start">
                            <div>
                                <p className="text-muted mb-1 text-uppercase fw-semibold" style={{ fontSize: '0.8rem' }}>Active Allocations</p>
                                <h3 className="fw-bold mb-0">{activeAllocationsCount}</h3>
                            </div>
                            <div className="bg-warning bg-opacity-10 p-2 rounded">
                                <i className="bi bi-diagram-3 text-warning fs-4"></i>
                            </div>
                        </div>
                        <div className="mt-3 d-flex align-items-center text-muted" style={{ fontSize: '0.9rem' }}>
                            <span>{utilizationRate}% Utilization Rate</span>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 col-lg-3">
                    <div className="card h-100 p-3 shadow-sm border-0">
                        <div className="d-flex justify-content-between align-items-start">
                            <div>
                                <p className="text-muted mb-1 text-uppercase fw-semibold" style={{ fontSize: '0.8rem' }}>Requests</p>
                                <h3 className="fw-bold mb-0">{pendingRequestsCount}</h3>
                            </div>
                            <div className="bg-danger bg-opacity-10 p-2 rounded">
                                <i className="bi bi-clock-history text-danger fs-4"></i>
                            </div>
                        </div>
                        <div className="mt-3 d-flex align-items-center text-muted" style={{ fontSize: '0.9rem' }}>
                            <span>
                                {pendingRequestsCount > 0
                                    ? `${pendingRequestsCount} ${session.role === 'FACULTY' ? 'my request(s)' : 'request(s)'} pending`
                                    : 'No pending items'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-4 mb-4">
                {/* Recent Allocations Table - Now Full Width */}
                <div className="col-12">
                    <RecentAllocations
                        allocations={JSON.parse(JSON.stringify(recentAllocationsData))}
                        userRole={session.role}
                    />
                </div>
            </div>

            <div className="row g-4 mb-4">
                {/* Resource Utilization - Now below allocations */}
                <div className="col-12">
                    <div className="card shadow-sm border-0">
                        <div className="card-header bg-transparent border-0 py-3">
                            <h5 className="mb-0 fw-bold">Resource Summary</h5>
                        </div>
                        <div className="card-body">
                            <div className="row g-4">
                                {resourcesByType.map((group: any, index: number) => {
                                    const percentage = totalResources > 0
                                        ? (group._count.resource_id / totalResources) * 100
                                        : 0;
                                    const colors = ['primary', 'info', 'warning', 'success', 'danger'];
                                    const color = colors[index % colors.length];

                                    return (
                                        <div className="col-md-6 col-lg-4" key={group.resource_type}>
                                            <div className="mb-2 d-flex justify-content-between">
                                                <span className="fw-semibold">{group.resource_type}</span>
                                                <span className="text-muted">{group._count.resource_id} units</span>
                                            </div>
                                            <div className="progress" style={{ height: '8px' }}>
                                                <div
                                                    className={`progress-bar bg-${color}`}
                                                    role="progressbar"
                                                    style={{ width: `${percentage}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {resourcesByType.length === 0 && (
                                <p className="text-center text-muted py-4">No resource data available</p>
                            )}

                            <hr className="my-4" />

                            <div className="d-flex align-items-center p-3 bg-light rounded">
                                <div className="flex-shrink-0">
                                    <i className="bi bi-info-circle text-primary fs-4"></i>
                                </div>
                                <div className="ms-3">
                                    <p className="mb-0 text-muted small">
                                        Optimization Tip: Keep track of resource utilization to improve scheduling efficiency.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
