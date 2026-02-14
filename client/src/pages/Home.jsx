import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useGroup } from '../context/GroupContext';

const Home = () => {
    const { groups, fetchGroups, loading } = useGroup();

    useEffect(() => {
        fetchGroups();
    }, []);

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6 text-center text-blue-600">Bill Splitter</h1>
            <div className="flex justify-center mb-8">
                <Link to="/create-group" className="bg-blue-500 text-white px-6 py-2 rounded-full shadow hover:bg-blue-600 transition">
                    + Create New Group
                </Link>
            </div>

            {loading ? <p className="text-center">Loading...</p> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {groups.map(group => (
                        <Link key={group._id} to={`/group/${group._id}`} className="block">
                            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition cursor-pointer border border-gray-200">
                                <h2 className="text-xl font-bold mb-2">{group.name}</h2>
                                <p className="text-gray-600">{group.members.length} Members</p>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Home;
