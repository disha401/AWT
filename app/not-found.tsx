import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="d-flex flex-column align-items-center justify-content-center min-vh-100 text-center">
            <h1 className="fw-bold" style={{ fontSize: '4rem', color: '#004e92' }}>404</h1>
            <h3 className="mb-4">Page Not Found</h3>
            <p className="text-muted mb-4">The page you are looking for does not exist.</p>
            <Link href="/dashboard" className="btn btn-primary">
                Return to Dashboard
            </Link>
        </div>
    );
}
