'use client';

import { useState, useEffect } from 'react';

interface ResourceModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export default function ResourceModal({ isOpen, onClose, onSuccess }: ResourceModalProps) {
    const [formData, setFormData] = useState({
        resource_name: '',
        resource_type: 'Classroom'
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setFormData({ resource_name: '', resource_type: 'Classroom' });
        }
    }, [isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/resources', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                onSuccess();
                onClose();
            } else {
                alert('Failed to save resource');
            }
        } catch (error) {
            console.error(error);
            alert('Error saving resource');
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
                            <h5 className="modal-title fw-bold">Add New Resource</h5>
                            <button type="button" className="btn-close" onClick={onClose}></button>
                        </div>
                        <div className="modal-body p-4">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label text-muted small fw-bold uppercase">Resource Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={formData.resource_name}
                                        onChange={(e) => setFormData({ ...formData, resource_name: e.target.value })}
                                        required
                                        placeholder="e.g. Lab 3, Hall A"
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="form-label text-muted small fw-bold uppercase">Type</label>
                                    <select
                                        className="form-select"
                                        value={formData.resource_type}
                                        onChange={(e) => setFormData({ ...formData, resource_type: e.target.value })}
                                    >
                                        <option value="Classroom">Classroom</option>
                                        <option value="Laboratry">Laboratory</option>
                                        <option value="Meeting Room">Meeting Room</option>
                                        <option value="Auditorium">Auditorium</option>
                                    </select>
                                </div>
                                <div className="d-grid gap-2">
                                    <button type="submit" className="btn btn-primary" disabled={loading}>
                                        {loading ? 'Saving...' : 'Add Resource'}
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
