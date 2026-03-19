'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import FacultyModal from '@/components/FacultyModal';

interface Faculty {
    faculty_id?: number;
    id?: string;
    _id?: string;
    name: string;
    email: string;
    department: string;
    designation: string;
}

interface FacultyDashboardProps {
    faculties: Faculty[];
    userRole: string;
}

export default function FacultyDashboard({ faculties, userRole }: FacultyDashboardProps) {
    const router = useRouter();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingFaculty, setEditingFaculty] = useState<Faculty | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 7;

    // Filter faculties
    const filteredFaculties = faculties.filter(f =>
        f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.department.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Pagination logic
    const totalPages = Math.ceil(filteredFaculties.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedFaculties = filteredFaculties.slice(startIndex, startIndex + itemsPerPage);

    const handleDelete = async (id: number | string | undefined) => {
        if (!id || !confirm('Are you sure you want to delete this faculty?')) return;

        try {
            const res = await fetch(`/api/faculties/${id}`, { method: 'DELETE' });
            if (res.ok) {
                router.refresh();
            } else {
                alert('Failed to delete faculty');
            }
        } catch (error) {
            console.error(error);
            alert('Error deleting faculty');
        }
    };

    const handleEdit = (faculty: Faculty) => {
        setEditingFaculty(faculty);
        setIsModalOpen(true);
    };

    const handleAdd = () => {
        setEditingFaculty(null);
        setIsModalOpen(true);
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
                                    placeholder="Search faculty by name, email, or dept..."
                                    value={searchTerm}
                                    onChange={(e) => {
                                        setSearchTerm(e.target.value);
                                        setCurrentPage(1); // Reset to first page on search
                                    }}
                                />
                            </div>
                        </div>
                        {userRole === 'ADMIN' && (
                            <div className="col-md-6 text-md-end">
                                <button className="btn btn-primary" onClick={handleAdd}>
                                    <i className="bi bi-plus-lg me-2"></i>
                                    Add New Faculty
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="card shadow-sm border-0">
                <div className="table-responsive">
                    <table className="table table-hover mb-0">
                        <thead className="bg-light">
                            <tr>
                                <th>Name / Email</th>
                                <th>Department</th>
                                <th>Designation</th>
                                <th>Status</th>
                                {userRole === 'ADMIN' && <th className="text-end">Actions</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedFaculties.length > 0 ? (
                                paginatedFaculties.map((faculty) => (
                                    <tr key={faculty.faculty_id || faculty._id || faculty.id}>
                                        <td>
                                            <div className="d-flex align-items-center">
                                                <div className="avatar me-3 bg-light text-primary rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px', fontWeight: 'bold' }}>
                                                    {faculty.name.substring(0, 2).toUpperCase()}
                                                </div>
                                                <div>
                                                    <div className="fw-bold text-dark">{faculty.name}</div>
                                                    <div className="small text-muted">{faculty.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span className="badge badge-info text-dark bg-opacity-10" style={{ backgroundColor: 'rgba(37, 99, 235, 0.1)' }}>
                                                {faculty.department}
                                            </span>
                                        </td>
                                        <td>{faculty.designation}</td>
                                        <td>
                                            <span className="badge badge-success">Active</span>
                                        </td>
                                        {userRole === 'ADMIN' && (
                                            <td className="text-end">
                                                <div className="btn-group">
                                                    <button
                                                        className="btn btn-sm btn-outline-secondary border-0"
                                                        onClick={() => handleEdit(faculty)}
                                                        title="Edit"
                                                    >
                                                        <i className="bi bi-pencil"></i> Edit
                                                    </button>
                                                    <button
                                                        className="btn btn-sm btn-outline-danger border-0"
                                                        onClick={() => handleDelete(faculty.faculty_id || faculty._id || faculty.id)}
                                                        title="Delete"
                                                    >
                                                        <i className="bi bi-trash"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        )}
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="text-center p-5 text-muted">
                                        <i className="bi bi-people display-4 mb-3 d-block"></i>
                                        No faculties found matching your criteria.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="card-footer bg-white py-3 border-top-0 d-flex justify-content-between align-items-center">
                        <div className="small text-muted">
                            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredFaculties.length)} of {filteredFaculties.length} entries
                        </div>
                        <nav>
                            <ul className="pagination">
                                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                                    <button className="page-link" onClick={() => setCurrentPage(p => Math.max(1, p - 1))}>Previous</button>
                                </li>
                                {[...Array(totalPages)].map((_, i) => (
                                    <li key={i} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
                                        <button className="page-link" onClick={() => setCurrentPage(i + 1)}>{i + 1}</button>
                                    </li>
                                ))}
                                <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                                    <button className="page-link" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}>Next</button>
                                </li>
                            </ul>
                        </nav>
                    </div>
                )}
            </div>

            <FacultyModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                initialData={editingFaculty}
                onSuccess={() => {
                    router.refresh();
                }}
            />
        </>
    );
}
