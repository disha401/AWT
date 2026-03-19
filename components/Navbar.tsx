'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import BackButton from './BackButton';

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();

    if (pathname === '/login' || pathname === '/signup' || pathname === '/') {
        return null;
    }


    const handleLogout = async () => {
        const res = await fetch('/api/auth/logout', { method: 'POST' });
        if (res.ok) {
            router.push('/login');
            router.refresh();
        }
    };

    return (
        <nav className="navbar navbar-expand-lg custom-navbar sticky-top glass-navbar z-3 shadow-sm">
            <div className="container">
                <div className="d-flex align-items-center">
                    <BackButton />
                    <Link href="/" className="navbar-brand fw-bold d-flex align-items-center">
                        <span className="brand-text">FacultyHub</span>
                    </Link>
                </div>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto align-items-center">
                        <li className="nav-item">
                            <Link href="/dashboard" className={`nav-link ${pathname === '/dashboard' ? 'active' : ''}`}>
                                Dashboard
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link href="/faculties" className={`nav-link ${pathname === '/faculties' ? 'active' : ''}`}>
                                Faculties
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link href="/resources" className={`nav-link ${pathname === '/resources' ? 'active' : ''}`}>
                                Resources
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link href="/allocations" className={`nav-link ${pathname === '/allocations' ? 'active' : ''}`}>
                                Allocations
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link href="/buildings" className={`nav-link ${pathname === '/buildings' ? 'active' : ''}`}>
                                Buildings
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link href="/maintenance" className={`nav-link ${pathname === '/maintenance' ? 'active' : ''}`}>
                                Maintenance
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link href="/feedback" className={`nav-link ${pathname === '/feedback' ? 'active' : ''}`}>
                                Feedback
                            </Link>
                        </li>
                        <li className="nav-item ms-lg-3">
                            {pathname === '/' ? (
                                <Link href="/login" className="btn btn-primary btn-sm rounded-pill px-4">
                                    Log In
                                </Link>
                            ) : pathname === '/login' ? (
                                <Link href="/signup" className="btn btn-primary btn-sm rounded-pill px-4">
                                    Sign Up
                                </Link>
                            ) : (
                                <button onClick={handleLogout} className="btn btn-danger btn-sm rounded-pill px-4">
                                    Log Out
                                </button>
                            )}
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}
