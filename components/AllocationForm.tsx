'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AllocationForm() {
    const router = useRouter();
    const [facultyId, setFacultyId] = useState('');
    const [resourceId, setResourceId] = useState('');
    const [faculties, setFaculties] = useState<any[]>([]);
    const [resources, setResources] = useState<any[]>([]);

    useEffect(() => {
        // Fetch faculties and resources for dropdowns
        fetch('/api/faculties').then(res => res.json()).then(data => setFaculties(data));
        fetch('/api/resources').then(res => res.json()).then(data => setResources(data));
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch('/api/allocations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    faculty_id: parseInt(facultyId),
                    resource_id: parseInt(resourceId)
                }),
            });
            if (res.ok) {
                setFacultyId('');
                setResourceId('');
                router.refresh();
            } else {
                alert('Failed to allocate resource');
            }
        } catch (error) {
            console.error(error);
            alert('Error creating allocation');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="card p-4" style={{ maxWidth: '600px' }}>
            <h4 className="mb-4">New Allocation</h4>
            <div className="mb-3">
                <label className="form-label">Faculty</label>
                <select className="form-select" value={facultyId} onChange={(e) => setFacultyId(e.target.value)} required>
                    <option value="">Select Faculty</option>
                    {faculties.map(f => (
                        <option key={f.faculty_id} value={f.faculty_id}>{f.name}</option>
                    ))}
                </select>
            </div>
            <div className="mb-3">
                <label className="form-label">Resource</label>
                <select className="form-select" value={resourceId} onChange={(e) => setResourceId(e.target.value)} required>
                    <option value="">Select Resource</option>
                    {resources.map(r => (
                        <option key={r.resource_id} value={r.resource_id}>{r.resource_name}</option>
                    ))}
                </select>
            </div>
            <button type="submit" className="btn btn-primary">Allocate</button>
        </form>
    );
}
