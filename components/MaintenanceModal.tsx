'use client';

import { useState, useEffect } from 'react';

interface MaintenanceModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    resources: any[];
    users: any[];
}

export default function MaintenanceModal({ isOpen, onClose, onSuccess, resources, users }: MaintenanceModalProps) {
    const [formData, setFormData] = useState({
        resource_id: '',
        maintenance_type: '',
        scheduled_date: '',
        status: 'PENDING',
        assigned_to_id: '',
        notes: ''
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setFormData({
                resource_id: resources.length > 0 ? resources[0].resource_id.toString() : '',
                maintenance_type: 'ROUTINE',
                scheduled_date: new Date().toISOString().split('T')[0],
                status: 'PENDING',
                assigned_to_id: '',
                notes: ''
            });
        }
    }, [isOpen, resources]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/maintenance', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                onSuccess();
                onClose();
            } else {
                alert('Failed to log maintenance task');
            }
        } catch (error) {
            console.error(error);
            alert('Error saving maintenance log');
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
                            <h5 className="modal-title fw-bold">Log Maintenance</h5>
                            <button type="button" className="btn-close" onClick={onClose}></button>
                        </div>
                        <div className="modal-body p-4">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label text-muted small fw-bold text-uppercase">Target Resource</label>
                                    <select
                                        className="form-select"
                                        value={formData.resource_id}
                                        onChange={(e) => setFormData({ ...formData, resource_id: e.target.value })}
                                        required
                                    >
                                        <option value="" disabled>Select a resource</option>
                                        {resources.map(r => (
                                            <option key={r.resource_id} value={r.resource_id}>{r.resource_name} ({r.resource_type})</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <label className="form-label text-muted small fw-bold text-uppercase">Type</label>
                                        <select
                                            className="form-select"
                                            value={formData.maintenance_type}
                                            onChange={(e) => setFormData({ ...formData, maintenance_type: e.target.value })}
                                            required
                                        >
                                            <option value="ROUTINE">Routine Upkeep</option>
                                            <option value="REPAIR">Hardware Repair</option>
                                            <option value="CLEANING">Cleaning</option>
                                            <option value="INSPECTION">Inspection</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label text-muted small fw-bold text-uppercase">Date</label>
                                        <input
                                            type="date"
                                            className="form-control"
                                            value={formData.scheduled_date}
                                            onChange={(e) => setFormData({ ...formData, scheduled_date: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <label className="form-label text-muted small fw-bold text-uppercase">Status</label>
                                        <select
                                            className="form-select"
                                            value={formData.status}
                                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                            required
                                        >
                                            <option value="PENDING">Pending</option>
                                            <option value="IN_PROGRESS">In Progress</option>
                                            <option value="COMPLETED">Completed</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label text-muted small fw-bold text-uppercase">Assign To</label>
                                        <select
                                            className="form-select"
                                            value={formData.assigned_to_id}
                                            onChange={(e) => setFormData({ ...formData, assigned_to_id: e.target.value })}
                                        >
                                            <option value="">Unassigned</option>
                                            {users.map(u => (
                                                <option key={u.user_id} value={u.user_id}>{u.name} ({u.role})</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div className="mb-4">
                                    <label className="form-label text-muted small fw-bold text-uppercase">Notes</label>
                                    <textarea
                                        className="form-control"
                                        rows={3}
                                        value={formData.notes}
                                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                        placeholder="Add any additional context or instructions..."
                                    ></textarea>
                                </div>
                                <div className="d-grid gap-2">
                                    <button type="submit" className="btn btn-primary" disabled={loading}>
                                        {loading ? 'Saving...' : 'Log Task'}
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
