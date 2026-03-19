'use client';

import { useState, useEffect } from 'react';

interface FeedbackModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    resources: any[];
    currentUser: any;
}

export default function FeedbackModal({ isOpen, onClose, onSuccess, resources, currentUser }: FeedbackModalProps) {
    const [formData, setFormData] = useState({
        resource_id: '',
        rating: 5,
        comments: ''
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setFormData({
                resource_id: resources.length > 0 ? resources[0].resource_id.toString() : '',
                rating: 5,
                comments: ''
            });
        }
    }, [isOpen, resources]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/feedback', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    user_id: currentUser.user_id
                }),
            });

            if (res.ok) {
                onSuccess();
                onClose();
            } else {
                alert('Failed to submit feedback');
            }
        } catch (error) {
            console.error(error);
            alert('Error saving feedback');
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
                            <h5 className="modal-title fw-bold">Submit Feedback</h5>
                            <button type="button" className="btn-close" onClick={onClose}></button>
                        </div>
                        <div className="modal-body p-4">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label text-muted small fw-bold text-uppercase">Resource</label>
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
                                <div className="mb-3">
                                    <label className="form-label text-muted small fw-bold text-uppercase d-block">Rating</label>
                                    <div className="d-flex gap-2">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <i 
                                                key={star} 
                                                className={`bi bi-star-fill fs-3 cursor-pointer ${star <= formData.rating ? 'text-warning' : 'text-muted opacity-25'}`}
                                                style={{ cursor: 'pointer' }}
                                                onClick={() => setFormData({ ...formData, rating: star })}
                                            ></i>
                                        ))}
                                    </div>
                                </div>
                                <div className="mb-4">
                                    <label className="form-label text-muted small fw-bold text-uppercase">Comments & Review</label>
                                    <textarea
                                        className="form-control"
                                        rows={4}
                                        value={formData.comments}
                                        onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                                        placeholder="Briefly describe your experience or any issues encountered..."
                                    ></textarea>
                                </div>
                                <div className="d-grid gap-2">
                                    <button type="submit" className="btn btn-primary" disabled={loading}>
                                        {loading ? 'Submitting...' : 'Submit Feedback'}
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
