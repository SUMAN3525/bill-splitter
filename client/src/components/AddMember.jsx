import React, { useState } from 'react';
import { useGroup } from '../context/GroupContext';
import { useParams } from 'react-router-dom';

const AddMember = () => {
    const { id: groupId } = useParams();
    const { addMember } = useGroup();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name) return;
        addMember(groupId, { name, email });
        setName('');
        setEmail('');
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow-md mt-4">
            <h3 className="text-lg font-semibold mb-2">Add Member</h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-2">
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border p-2 rounded"
                    required
                />
                <input
                    type="email"
                    placeholder="Email (Optional)"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border p-2 rounded"
                />
                <button type="submit" className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition">
                    Type (+ Add)
                </button>
            </form>
        </div>
    );
};

export default AddMember;
