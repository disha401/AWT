'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AllocationModal from './AllocationModal';

interface Allocation {
    allocation_id: number;
    faculty: { name: string; department: string };
    resource: { resource_name: string; resource_type: string };
    start_time: string;
    end_time: string;
    status: string;
}

interface AllocationDashboardProps {
    allocations: Allocation[];
    faculties: any[];
    resources: any[];
    userRole?: string;
}

export default function AllocationDashboard({ allocations, faculties, resources, userRole }: AllocationDashboardProps) {
    const router = useRouter();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loadingAction, setLoadingAction] = useState<number | null>(null);

    const filteredAllocations = allocations.filter(a =>
        a.faculty.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.resource.resource_name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSuccess = () => {
        router.refresh();
    };

    const handleAction = async (id: number, status: 'APPROVED' | 'REJECTED') => {
        setLoadingAction(id);
        try {
            const res = await fetch(`/api/allocations/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status }),
            });
            if (res.ok) {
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
        <>
            <div className="card shadow-sm border-0 mb-4">
                <div className="card-body p-3">
                    <div className="row g-3 align-items-center">
                        <div className="col-md-6">
                            <div className="search-input-wrapper">
                                <i className="bi bi-search search-icon"></i>
                                <input
                                    type="text"
                                    className="form-control search-input"
                                    placeholder="Search allocations..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="col-md-6 text-md-end">
                            <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
                                <i className="bi bi-plus-lg me-2"></i>
                                {userRole === 'FACULTY' ? 'Request Allocation' : 'Allocate Resource'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card shadow-sm border-0">
                <div className="table-responsive">
                    <table className="table table-hover mb-0">
                        <thead className="bg-light">
                            <tr>
                                <th>Faculty</th>
                                <th>Resource</th>
                                <th>Time Slot</th>
                                <th>Status</th>
                                {userRole === 'APPROVER' && <th className="text-end">Actions</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {filteredAllocations.length > 0 ? (
                                filteredAllocations.map((allocation) => {
                                    const now = new Date();
                                    const start = new Date(allocation.start_time);
                                    const end = new Date(allocation.end_time);
                                    const isPast = end < now;
                                    const isActive = start <= now && !isPast;

                                    let badgeClass = "badge bg-secondary bg-opacity-10 text-secondary px-3 py-2 rounded-pill";
                                    let statusText = allocation.status;

                                    if (allocation.status === 'REJECTED') {
                                        badgeClass = "badge bg-danger bg-opacity-10 text-danger px-3 py-2 rounded-pill";
                                        statusText = "Rejected";
                                    } else if (allocation.status === 'APPROVED') {
                                        if (isActive) {
                                            badgeClass = "badge bg-success bg-opacity-10 text-success px-3 py-2 rounded-pill";
                                            statusText = "Active";
                                        } else if (isPast) {
                                            badgeClass = "badge bg-secondary bg-opacity-10 text-secondary px-3 py-2 rounded-pill";
                                            statusText = "Completed";
                                        } else {
                                            badgeClass = "badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill";
                                            statusText = "Scheduled";
                                        }
                                    } else if (allocation.status === 'PENDING') {
                                        badgeClass = "badge bg-warning bg-opacity-10 text-warning px-3 py-2 rounded-pill";
                                        statusText = "Pending";
                                    }

                                    return (
                                        <tr key={allocation.allocation_id}>
                                            <td>
                                                <div className="fw-bold">{allocation.faculty.name}</div>
                                                <small className="text-muted">{allocation.faculty.department}</small>
                                            </td>
                                            <td>
                                                <div className="fw-bold">{allocation.resource.resource_name}</div>
                                                <small className="text-muted">{allocation.resource.resource_type}</small>
                                            </td>
                                            <td>
                                                <div className="text-nowrap" suppressHydrationWarning>{start.toLocaleString()}</div>
                                                <div className="text-muted small">to</div>
                                                <div className="text-nowrap" suppressHydrationWarning>{end.toLocaleString()}</div>
                                            </td>
                                            <td>
                                                <span className={badgeClass}>
                                                    {statusText}
                                                </span>
                                            </td>
                                            {userRole === 'APPROVER' && (
                                                <td className="text-end">
                                                    {allocation.status === 'PENDING' ? (
                                                        <div className="d-flex justify-content-end gap-2">
                                                            <button
                                                                className="btn btn-sm btn-success px-3 rounded-pill d-flex align-items-center gap-2"
                                                                onClick={() => handleAction(allocation.allocation_id, 'APPROVED')}
                                                                disabled={loadingAction === allocation.allocation_id}
                                                            >
                                                                {loadingAction === allocation.allocation_id ? (
                                                                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                                                ) : (
                                                                    <i className="bi bi-check-lg"></i>
                                                                )}
                                                                Approve
                                                            </button>
                                                            <button
                                                                className="btn btn-sm btn-danger px-3 rounded-pill d-flex align-items-center gap-2"
                                                                onClick={() => handleAction(allocation.allocation_id, 'REJECTED')}
                                                                disabled={loadingAction === allocation.allocation_id}
                                                            >
                                                                {loadingAction === allocation.allocation_id ? (
                                                                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                                                ) : (
                                                                    <i className="bi bi-x-lg"></i>
                                                                )}
                                                                Reject
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <span className="text-muted small">Decided</span>
                                                    )}
                                                </td>
                                            )
                                            }
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan={userRole === 'APPROVER' ? 5 : 4} className="text-center p-5 text-muted">
                                        No allocations found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div >

            <AllocationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={handleSuccess}
                faculties={faculties}
                resources={resources}
                userRole={userRole}
            />
        </>
    );
}
