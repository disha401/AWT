"use client";

import Link from 'next/link';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
    const router = useRouter();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name, email, password })
            });

            const data = await res.json();

            if (res.ok) {
                router.push('/login');
            } else {
                setError(data.error || 'Failed to create account');
            }
        } catch (err) {
            setError('An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="d-flex align-items-center justify-content-center position-relative" style={{ minHeight: 'calc(100vh - 16px)', marginTop: '-16px', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
            <div className="position-absolute top-0 start-0 m-4">
                <Link href="/" className="btn btn-primary rounded-circle shadow-sm p-0 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }} title="Go Back">
                    <i className="bi bi-arrow-left fs-5 text-white"></i>
                </Link>
            </div>
            <div className="card shadow-lg p-5" style={{ width: '400px', borderRadius: '15px' }}>
                <div className="text-center mb-4">
                    <h3 className="fw-bold" style={{ color: '#004e92' }}>Create Account</h3>
                    <p className="text-muted">Join FacultyHub today</p>
                </div>
                {error && <div className="alert alert-danger" role="alert">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Full Name</label>
                        <input type="text" className="form-control" placeholder="Disha Patel" value={name} onChange={(e) => setName(e.target.value)} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Email Address</label>
                        <input type="email" className="form-control" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div className="mb-4">
                        <label className="form-label">Password</label>
                        <input type="password" className="form-control" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
                    </div>
                    <button type="submit" className="btn btn-primary w-100 mb-3" disabled={loading}>
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                    <div className="text-center">
                        <span className="text-muted">Already have an account? </span>
                        <Link href="/login" className="text-decoration-none fw-bold" style={{ color: '#004e92' }}>Log in</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
