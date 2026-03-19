'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import BuildingModal from './BuildingModal';

interface Building {
    building_id: number;
    building_name: string;
    building_number: string;
    total_floors: number;
}

interface BuildingDashboardProps {
    buildings: Building[];
}

export default function BuildingDashboard({ buildings }: BuildingDashboardProps) {
    const router = useRouter();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Filter buildings
    const filteredBuildings = buildings.filter(b =>
        b.building_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.building_number.toLowerCase().includes(searchTerm.toLowerCase())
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
                            <div className="search-input-wrapper position-relative">
                                <i className="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
                                <input
                                    type="text"
                                    className="form-control ps-5"
                                    placeholder="Search buildings..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="col-md-6 text-md-end">
                            <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
                                <i className="bi bi-plus-lg me-2"></i>
                                Add Building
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
                                <th>Name</th>
                                <th>Code / Number</th>
                                <th>Total Floors</th>
                                <th className="text-end">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredBuildings.length > 0 ? (
                                filteredBuildings.map((building) => (
                                    <tr key={building.building_id}>
                                        <td className="fw-bold">{building.building_name}</td>
                                        <td>
                                            <span className="badge bg-light text-dark border">
                                                {building.building_number}
                                            </span>
                                        </td>
                                        <td>{building.total_floors} Floors</td>
                                        <td className="text-end">
                                            <button className="btn btn-sm btn-outline-secondary border-0 rounded-circle">
                                                <i className="bi bi-pencil"></i>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="text-center p-5 text-muted">
                                        No buildings found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <BuildingModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={handleSuccess}
            />
        </>
    );
}
