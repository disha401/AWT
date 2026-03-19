'use client';

import { useState, useEffect } from 'react';

interface AllocationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    faculties: any[];
    resources: any[];
    userRole?: string;
}

export default function AllocationModal({ isOpen, onClose, onSuccess, faculties, resources, userRole }: AllocationModalProps) {
    const [formData, setFormData] = useState({
        faculty_id: '',
        resource_id: '',
        start_time: '',
        end_time: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (isOpen) {
            setFormData({ faculty_id: '', resource_id: '', start_time: '', end_time: '' });
            setError('');
        }
    }, [isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            // For faculty, we don't send faculty_id, the backend handles it
            const payload = { ...formData };
            if (userRole === 'FACULTY') {
                delete (payload as any).faculty_id;
            }

            const res = await fetch('/api/allocations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            const data = await res.json();

            if (res.ok) {
                onSuccess();
                onClose();
            } else {
                setError(data.error + (data.details ? ` (${data.details})` : '') || 'Failed to create allocation');
            }
        } catch (error) {
            setError('Error creating allocation');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <>
            <div className="modal-backdrop fade show" style={{ zIndex: 1040 }}></div>
            <div className="modal fade show d-block" tabIndex={-1} style={{ zIndex: 1050 }}>
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content border-0 shadow-lg">
                        <div className="modal-header border-bottom-0">
                            <h5 className="modal-title fw-bold">
                                {userRole === 'FACULTY' ? 'Request Resource' : 'Allocate Resource'}
                            </h5>
                            <button type="button" className="btn-close" onClick={onClose}></button>
                        </div>
                        <div className="modal-body p-4">
                            {error && (
                                <div className="alert alert-danger d-flex align-items-center mb-3" role="alert">
                                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                                    <div>{error}</div>
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>
                                {userRole !== 'FACULTY' && (
                                    <div className="mb-3">
                                        <label className="form-label text-muted small fw-bold uppercase">Faculty</label>
                                        <select
                                            className="form-select"
                                            value={formData.faculty_id}
                                            onChange={(e) => setFormData({ ...formData, faculty_id: e.target.value })}
                                            required
                                        >
                                            <option value="">Select Faculty</option>
                                            {faculties.map(f => (
                                                <option key={f.faculty_id || f.id} value={f.faculty_id || f.id}>
                                                    {f.name} ({f.department})
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                )}

                                <div className="mb-3">
                                    <label className="form-label text-muted small fw-bold uppercase">Resource</label>
                                    <select
                                        className="form-select"
                                        value={formData.resource_id}
                                        onChange={(e) => setFormData({ ...formData, resource_id: e.target.value })}
                                        required
                                    >
                                        <option value="">Select Resource</option>
                                        {resources.map(r => (
                                            <option key={r.resource_id} value={r.resource_id}>
                                                {r.resource_name} ({r.resource_type})
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="row g-2 mb-4">
                                    <div className="col-6">
                                        <label className="form-label text-muted small fw-bold uppercase">Start Time</label>
                                        <input
                                            type="datetime-local"
                                            className="form-control"
                                            value={formData.start_time}
                                            onChange={(e) => setFormData({ ...formData, start_time: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="col-6">
                                        <label className="form-label text-muted small fw-bold uppercase">End Time</label>
                                        <input
                                            type="datetime-local"
                                            className="form-control"
                                            value={formData.end_time}
                                            onChange={(e) => setFormData({ ...formData, end_time: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="d-grid gap-2">
                                    <button type="submit" className="btn btn-primary" disabled={loading}>
                                        {loading ? 'Processing...' : (userRole === 'FACULTY' ? 'Submit Request' : 'Confirm Allocation')}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

