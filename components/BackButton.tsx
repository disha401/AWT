'use client';

import { useRouter } from 'next/navigation';

export default function BackButton() {
    const router = useRouter();

    return (
        <button
            onClick={() => router.back()}
            className="btn btn-primary rounded-circle shadow-sm p-0 d-flex align-items-center justify-content-center me-3"
            style={{ width: '40px', height: '40px' }}
            title="Go Back"
        >
            <i className="bi bi-arrow-left fs-5 text-white"></i>
        </button>
    );
}
