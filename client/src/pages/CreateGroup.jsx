import React, { useState } from 'react';
import { useGroup } from '../context/GroupContext';
import { useNavigate } from 'react-router-dom';

const CreateGroup = () => {
    const [name, setName] = useState('');
    const { createGroup } = useGroup();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name) return;
        const newGroup = await createGroup({ name, members: [] }); // Start with no members or add logic to add initial members
        if (newGroup) {
            navigate(`/group/${newGroup._id}`);
        }
    };

    return (
        <div className="container mx-auto p-4 max-w-md">
            <h2 className="text-2xl font-bold mb-4">Create Group</h2>
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
                <label className="block text-gray-700 text-sm font-bold mb-2">Group Name</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    placeholder="e.g. Goa Trip"
                />
                <button type="submit" className="mt-4 bg-green-500 text-white font-bold py-2 px-4 rounded w-full hover:bg-green-600 transition">
                    Create
                </button>
            </form>
        </div>
    );
};

export default CreateGroup;
