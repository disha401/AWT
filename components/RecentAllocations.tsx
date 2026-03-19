'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Allocation {
    allocation_id: number;
    faculty: { name: string };
    resource: { resource_name: string; resource_type: string };
    start_time: string;
    end_time: string;
    status: string;
}

interface RecentAllocationsProps {
    allocations: Allocation[];
    userRole: string;
}

export default function RecentAllocations({ allocations, userRole }: RecentAllocationsProps) {
    const router = useRouter();
    const [loadingAction, setLoadingAction] = useState<number | null>(null);
    const [localAllocations, setLocalAllocations] = useState(allocations);

    const handleAction = async (id: number, status: 'APPROVED' | 'REJECTED') => {
        setLoadingAction(id);
        try {
            const res = await fetch(`/api/allocations/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status }),
            });
            if (res.ok) {
                // Update local state for immediate feedback
                setLocalAllocations(prev =>
                    prev.map(a => a.allocation_id === id ? { ...a, status } : a)
                );
                router.refresh();
            } else {
                alert('Failed to update status');
            }
        } catch (error) {
            alert('An error occurred');
        } finally {
            setLoadingAction(null);
        }
    };

    return (
        <div className="card h-100 shadow-sm border-0">
            <div className="card-header bg-transparent border-0 py-3 d-flex justify-content-between align-items-center">
                <h5 className="mb-0 fw-bold">Recent Allocations</h5>
                <Link href="/allocations" className="btn btn-sm btn-outline-primary rounded-pill">View All</Link>
            </div>
            <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                        <tr>
                            <th className="ps-4">Resource</th>
                            <th>Faculty</th>
                            <th>Time</th>
                            <th>Status</th>
                            <th className="text-end pe-4">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {localAllocations.length > 0 ? (
                            localAllocations.map((allocation) => {
                                const now = new Date();
                                const start = new Date(allocation.start_time);
                                const end = new Date(allocation.end_time);
                                const isPast = end < now;
                                const isActive = start <= now && !isPast;

                                let statusBadge = <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 rounded-pill">Pending</span>;

                                if (allocation.status === 'REJECTED') {
                                    statusBadge = <span className="badge bg-danger bg-opacity-10 text-danger px-3 py-2 rounded-pill">Rejected</span>;
                                } else if (allocation.status === 'APPROVED') {
                                    if (isActive) {
                                        statusBadge = <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 rounded-pill">Active</span>;
                                    } else if (isPast) {
                                        statusBadge = <span className="badge bg-secondary bg-opacity-10 text-secondary px-3 py-2 rounded-pill">Completed</span>;
                                    } else {
                                        statusBadge = <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill">Scheduled</span>;
                                    }
                                }

                                return (
                                    <tr key={allocation.allocation_id}>
                                        <td className="ps-4">
                                            <div className="d-flex align-items-center">
                                                <div className="bg-light p-2 rounded me-3">
                                                    <i className="bi bi-display"></i>
                                                </div>
                                                <div>
                                                    <h6 className="mb-0">{allocation.resource.resource_name}</h6>
                                                    <small className="text-muted">{allocation.resource.resource_type}</small>
                                                </div>
                                            </div>
                                        </td>
                                        <td>{allocation.faculty.name}</td>
                                        <td>
                                            <div className="small" suppressHydrationWarning>{start.toLocaleDateString()}</div>
                                            <div className="text-muted smaller" suppressHydrationWarning>
                                                {start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </div>
                                        </td>
                                        <td>{statusBadge}</td>
                                        <td className="text-end pe-4">
                                            {userRole === 'APPROVER' || userRole === 'ADMIN' ? (
                                                allocation.status === 'PENDING' ? (
                                                    <div className="d-flex justify-content-end gap-1">
                                                        <button
                                                            className="btn btn-sm btn-success p-1"
                                                            onClick={() => handleAction(allocation.allocation_id, 'APPROVED')}
                                                            disabled={loadingAction === allocation.allocation_id}
                                                            title="Approve"
                                                        >
                                                            <i className="bi bi-check-lg"></i>
                                                        </button>
                                                        <button
                                                            className="btn btn-sm btn-danger p-1"
                                                            onClick={() => handleAction(allocation.allocation_id, 'REJECTED')}
                                                            disabled={loadingAction === allocation.allocation_id}
                                                            title="Reject"
                                                        >
                                                            <i className="bi bi-x-lg"></i>
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <span className={`badge ${allocation.status === 'APPROVED' ? 'bg-success' : 'bg-danger'} bg-opacity-10 ${allocation.status === 'APPROVED' ? 'text-success' : 'text-danger'} px-3 py-2 rounded-pill`}>
                                                        {allocation.status}
                                                    </span>
                                                )
                                            ) : (
                                                <button className="btn btn-sm btn-link text-muted">
                                                    <i className="bi bi-three-dots-vertical"></i>
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })
                        ) : (
                            <tr>
                                <td colSpan={5} className="text-center py-5 text-muted">No recent allocations found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
