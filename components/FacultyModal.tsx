'use client';

import { useEffect } from 'react';
import FacultyForm from './FacultyForm';

interface FacultyModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialData?: any;
    onSuccess?: () => void;
}

export default function FacultyModal({ isOpen, onClose, initialData, onSuccess }: FacultyModalProps) {

    // Prevent scrolling when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="modal-backdrop-custom">
            <div className="modal-container-custom">
                <div className="card shadow-lg border-0" style={{ width: '100%', maxWidth: '550px' }}>
                    <div className="card-header bg-white border-bottom p-4 d-flex justify-content-between align-items-center">
                        <h5 className="mb-0 fw-bold text-primary">
                            {initialData ? 'Edit Faculty' : 'Add New Faculty'}
                        </h5>
                        <button
                            type="button"
                            className="btn-close"
                            onClick={onClose}
                            aria-label="Close"
                        ></button>
                    </div>
                    <div className="card-body p-4">
                        <FacultyForm
                            initialData={initialData}
                            onSuccess={() => {
                                if (onSuccess) onSuccess();
                                onClose();
                            }}
                            onCancel={onClose}
                        />
                    </div>
                </div>
            </div>

            <style>{`
                .modal-backdrop-custom {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background-color: rgba(0, 0, 0, 0.5);
                    z-index: 1050;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    backdrop-filter: blur(4px);
                    animation: fadeIn 0.2s ease-out;
                }
                
                .modal-container-custom {
                    width: 100%;
                    padding: 1rem;
                    display: flex;
                    justify-content: center;
                    animation: slideUp 0.3s ease-out;
                }
                
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                
                @keyframes slideUp {
                    from { transform: translateY(20px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
            `}</style>
        </div>
    );
}
