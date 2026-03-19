'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ResourceModal from './ResourceModal';

interface Resource {
    resource_id: number;
    resource_name: string;
    resource_type: string;
    status: string;
}

interface ResourceDashboardProps {
    resources: Resource[];
}

export default function ResourceDashboard({ resources }: ResourceDashboardProps) {
    const router = useRouter();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Filter resources
    const filteredResources = resources.filter(r =>
        r.resource_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.resource_type.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSuccess = () => {
        router.refresh();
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
                                    placeholder="Search resources..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="col-md-6 text-md-end">
                            <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
                                <i className="bi bi-plus-lg me-2"></i>
                                Add Resource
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
                                <th>Resource Name</th>
                                <th>Type</th>
                                <th>Status</th>
                                <th className="text-end">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredResources.length > 0 ? (
                                filteredResources.map((resource) => (
                                    <tr key={resource.resource_id}>
                                        <td className="fw-bold">{resource.resource_name}</td>
                                        <td>
                                            <span className="badge badge-info bg-opacity-10 text-dark">
                                                {resource.resource_type}
                                            </span>
                                        </td>
                                        <td>
                                            <span className={`badge ${resource.status === 'Available' ? 'badge-success' : 'badge-warning'}`}>
                                                {resource.status}
                                            </span>
                                        </td>
                                        <td className="text-end">
                                            <button className="btn btn-sm btn-outline-secondary border-0">
                                                <i className="bi bi-pencil"></i>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="text-center p-5 text-muted">
                                        No resources found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <ResourceModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={handleSuccess}
            />
        </>
    );
}
