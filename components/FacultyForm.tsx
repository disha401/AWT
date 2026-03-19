'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface FacultyData {
    faculty_id?: number;
    id?: string;
    _id?: string;
    name: string;
    email: string;
    department: string;
    designation: string;
}

interface FacultyFormProps {
    initialData?: FacultyData | null;
    onSuccess?: () => void;
    onCancel?: () => void;
}

export default function FacultyForm({ initialData, onSuccess, onCancel }: FacultyFormProps) {
    const router = useRouter();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [department, setDepartment] = useState('');
    const [designation, setDesignation] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (initialData) {
            setName(initialData.name || '');
            setEmail(initialData.email || '');
            setDepartment(initialData.department || '');
            setDesignation(initialData.designation || '');
        } else {
            setName('');
            setEmail('');
            setDepartment('');
            setDesignation('');
        }
    }, [initialData]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const facultyRecordId = initialData?.faculty_id || initialData?._id || initialData?.id;
            const url = facultyRecordId
                ? `/api/faculties/${facultyRecordId}`
                : '/api/faculties';

            const method = facultyRecordId ? 'PATCH' : 'POST';

            const res = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, department, designation }),
            });

            if (res.ok) {
                router.refresh();
                if (onSuccess) onSuccess();
                if (!initialData) { // Clear form if adding new
                    setName('');
                    setEmail('');
                    setDepartment('');
                    setDesignation('');
                }
            } else {
                const data = await res.json();
                setError(data.error || 'Failed to save faculty');
            }
        } catch (error) {
            console.error(error);
            setError('An unexpected error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            {error && <div className="alert alert-danger p-2 mb-3 small">{error}</div>}

            <div className="mb-3">
                <label className="form-label small fw-bold text-muted">Full Name</label>
                <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="e.g. Disha Patel"
                />
            </div>

            <div className="mb-3">
                <label className="form-label small fw-bold text-muted">Email Address</label>
                <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="dishapatel@college.edu"
                />
            </div>

            <div className="row">
                <div className="col-md-6 mb-3">
                    <label className="form-label small fw-bold text-muted">Department</label>
                    <select
                        className="form-select"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        required
                    >
                        <option value="">Select Dept</option>
                        <option value="Computer Science">Computer Science</option>
                        <option value="Information Technology">Information Technology</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Mechanical">Mechanical</option>
                        <option value="Civil">Civil</option>
                        <option value="Mathematics">Mathematics</option>
                        <option value="Physics">Physics</option>
                    </select>
                </div>

                <div className="col-md-6 mb-3">
                    <label className="form-label small fw-bold text-muted">Designation</label>
                    <select
                        className="form-select"
                        value={designation}
                        onChange={(e) => setDesignation(e.target.value)}
                        required
                    >
                        <option value="">Select Role</option>
                        <option value="Professor">Professor</option>
                        <option value="Associate Professor">Associate Professor</option>
                        <option value="Assistant Professor">Assistant Professor</option>
                        <option value="Lecturer">Lecturer</option>
                        <option value="HOD">HOD</option>
                    </select>
                </div>
            </div>

            <div className="d-flex justify-content-end gap-2 mt-4">
                {onCancel && (
                    <button type="button" className="btn btn-light" onClick={onCancel} disabled={loading}>
                        Cancel
                    </button>
                )}
                <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Saving...' : (initialData ? 'Update Faculty' : 'Add Faculty')}
                </button>
            </div>
        </form>
    );
}
