'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ResourceForm() {
    const router = useRouter();
    const [resourceName, setResourceName] = useState('');
    const [resourceType, setResourceType] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch('/api/resources', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ resource_name: resourceName, resource_type: resourceType }),
            });
            if (res.ok) {
                setResourceName('');
                setResourceType('');
                router.refresh();
            } else {
                alert('Failed to create resource');
            }
        } catch (error) {
            console.error(error);
            alert('Error creating resource');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="card p-4" style={{ maxWidth: '600px' }}>
            <h4 className="mb-4">Add New Resource</h4>
            <div className="mb-3">
                <label className="form-label">Resource Name</label>
                <input type="text" className="form-control" value={resourceName} onChange={(e) => setResourceName(e.target.value)} required />
            </div>
            <div className="mb-3">
                <label className="form-label">Resource Type</label>
                <select className="form-select" value={resourceType} onChange={(e) => setResourceType(e.target.value)} required>
                    <option value="">Select Type</option>
                    <option value="Lab">Lab</option>
                    <option value="Classroom">Classroom</option>
                    <option value="Equipment">Equipment</option>
                </select>
            </div>
            <button type="submit" className="btn btn-primary">Add Resource</button>
        </form>
    );
}
