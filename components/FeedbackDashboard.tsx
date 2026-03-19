'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import FeedbackModal from './FeedbackModal';

interface Feedback {
    feedback_id: number;
    rating: number;
    comments?: string;
    created_at: string;
    resource: { resource_name: string };
    user: { name: string, role: string };
}

interface FeedbackDashboardProps {
    feedbacks: Feedback[];
    resources: any[];
    currentUser: any;
}

export default function FeedbackDashboard({ feedbacks, resources, currentUser }: FeedbackDashboardProps) {
    const router = useRouter();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Filter logic
    const filteredFeedbacks = feedbacks.filter(f =>
        f.resource?.resource_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.user?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (f.comments && f.comments.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const handleSuccess = () => {
        router.refresh();
    };

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }).map((_, i) => (
            <i key={i} className={`bi bi-star${i < rating ? '-fill text-warning' : ' text-muted'}`}></i>
        ));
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
                                    placeholder="Search feedback by resource or user..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="col-md-6 text-md-end">
                            <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
                                <i className="bi bi-chat-text me-2"></i>
                                Submit Feedback
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-4">
                {filteredFeedbacks.length > 0 ? (
                    filteredFeedbacks.map((item) => (
                        <div className="col-md-6 col-lg-4" key={item.feedback_id}>
                            <div className="card shadow-sm border-0 h-100 p-4">
                                <div className="d-flex justify-content-between align-items-start mb-3">
                                    <h6 className="fw-bold mb-0 text-primary">{item.resource?.resource_name || 'N/A'}</h6>
                                    <div className="d-flex gap-1">
                                        {renderStars(item.rating)}
                                    </div>
                                </div>
                                <p className="text-muted small fst-italic mb-3 flex-grow-1">
                                    "{item.comments || "No comments provided."}"
                                </p>
                                <div className="d-flex align-items-center justify-content-between mt-auto pt-3 border-top">
                                    <div className="d-flex align-items-center gap-2 text-muted small">
                                        <i className="bi bi-person-circle fs-5"></i>
                                        <span>{item.user?.name}</span>
                                    </div>
                                    <span className="text-muted small">
                                        {new Date(item.created_at).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-12">
                        <div className="card shadow-sm border-0 p-5 text-center text-muted">
                            <i className="bi bi-inbox fs-1 mb-3"></i>
                            <p className="mb-0">No feedback found.</p>
                        </div>
                    </div>
                )}
            </div>

            <FeedbackModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={handleSuccess}
                resources={resources}
                currentUser={currentUser}
            />
        </>
    );
}
