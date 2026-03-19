'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import MaintenanceModal from './MaintenanceModal';

interface MaintenanceTask {
    maintenance_id: number;
    maintenance_type: string;
    scheduled_date: string;
    status: string;
    notes?: string;
    resource: { resource_name: string };
    assigned_to?: { name: string };
}

interface MaintenanceDashboardProps {
    tasks: MaintenanceTask[];
    resources: any[];
    users: any[];
}

export default function MaintenanceDashboard({ tasks, resources, users }: MaintenanceDashboardProps) {
    const router = useRouter();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Filter logic
    const filteredTasks = tasks.filter(t => {
        const matchesSearch = t.maintenance_type.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              t.resource?.resource_name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'ALL' || t.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const handleSuccess = () => {
        router.refresh();
    };

    return (
        <>
            <div className="card shadow-sm border-0 mb-4">
                <div className="card-body p-3">
                    <div className="row g-3 align-items-center">
                        <div className="col-md-4">
                            <div className="search-input-wrapper position-relative">
                                <i className="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
                                <input
                                    type="text"
                                    className="form-control ps-5"
                                    placeholder="Search tasks or resources..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="col-md-4">
                            <select 
                                className="form-select" 
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="ALL">All Statuses</option>
                                <option value="PENDING">Pending</option>
                                <option value="IN_PROGRESS">In Progress</option>
                                <option value="COMPLETED">Completed</option>
                            </select>
                        </div>
                        <div className="col-md-4 text-md-end">
                            <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
                                <i className="bi bi-tools me-2"></i>
                                Log Maintenance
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
                                <th>Resource</th>
                                <th>Task Type</th>
                                <th>Scheduled Date</th>
                                <th>Assigned To</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTasks.length > 0 ? (
                                filteredTasks.map((task) => (
                                    <tr key={task.maintenance_id}>
                                        <td className="fw-bold">{task.resource?.resource_name || 'N/A'}</td>
                                        <td>{task.maintenance_type}</td>
                                        <td>{new Date(task.scheduled_date).toLocaleDateString()}</td>
                                        <td>
                                            {task.assigned_to?.name ? (
                                                <div className="d-flex align-items-center">
                                                    <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-2" style={{ width: '24px', height: '24px', fontSize: '10px' }}>
                                                        {task.assigned_to.name.charAt(0)}
                                                    </div>
                                                    <span>{task.assigned_to.name}</span>
                                                </div>
                                            ) : (
                                                <span className="text-muted fst-italic">Unassigned</span>
                                            )}
                                        </td>
                                        <td>
                                            <span className={`badge ${
                                                task.status === 'COMPLETED' ? 'bg-success' : 
                                                task.status === 'IN_PROGRESS' ? 'bg-warning text-dark' : 
                                                'bg-secondary'
                                            }`}>
                                                {task.status.replace('_', ' ')}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="text-center p-5 text-muted">
                                        No maintenance tasks found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <MaintenanceModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={handleSuccess}
                resources={resources}
                users={users}
            />
        </>
    );
}
