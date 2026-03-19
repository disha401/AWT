'use client';

import { useState, useEffect } from 'react';

interface BuildingModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export default function BuildingModal({ isOpen, onClose, onSuccess }: BuildingModalProps) {
    const [formData, setFormData] = useState({
        building_name: '',
        building_number: '',
        total_floors: 1
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setFormData({ building_name: '', building_number: '', total_floors: 1 });
        }
    }, [isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/buildings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                onSuccess();
                onClose();
            } else {
                alert('Failed to save building');
            }
        } catch (error) {
            console.error(error);
            alert('Error saving building');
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
                            <h5 className="modal-title fw-bold">Add New Building</h5>
                            <button type="button" className="btn-close" onClick={onClose}></button>
                        </div>
                        <div className="modal-body p-4">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label text-muted small fw-bold text-uppercase">Building Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={formData.building_name}
                                        onChange={(e) => setFormData({ ...formData, building_name: e.target.value })}
                                        required
                                        placeholder="e.g. Science Block, West Wing"
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label text-muted small fw-bold text-uppercase">Building Code / Number</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={formData.building_number}
                                        onChange={(e) => setFormData({ ...formData, building_number: e.target.value })}
                                        required
                                        placeholder="e.g. BLDG-01, W-100"
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="form-label text-muted small fw-bold text-uppercase">Total Floors</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        value={formData.total_floors}
                                        onChange={(e) => setFormData({ ...formData, total_floors: parseInt(e.target.value) })}
                                        required
                                        min="1"
                                        max="100"
                                    />
                                </div>
                                <div className="d-grid gap-2">
                                    <button type="submit" className="btn btn-primary" disabled={loading}>
                                        {loading ? 'Saving...' : 'Add Building'}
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
