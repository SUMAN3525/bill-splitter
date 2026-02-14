import React, { useState } from 'react';
import { useGroup } from '../context/GroupContext';
import { useParams } from 'react-router-dom';
import SplitPreview from './SplitPreview';

const AddExpense = () => {
    const { id: groupId } = useParams();
    const { currentGroup, addExpense } = useGroup();
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [paidBy, setPaidBy] = useState('');
    const [participants, setParticipants] = useState([]);

    if (!currentGroup) return <div>Loading members...</div>;

    const handleParticipantChange = (memberId) => {
        setParticipants(prev => {
            if (prev.includes(memberId)) {
                return prev.filter(id => id !== memberId);
            } else {
                return [...prev, memberId];
            }
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title || !amount || !paidBy || participants.length === 0) {
            alert("Please fill all fields");
            return;
        }

        await addExpense({
            title,
            amount: parseFloat(amount),
            paidBy,
            participants,
            groupId
        });

        // Reset
        setTitle('');
        setAmount('');
        setPaidBy('');
        setParticipants([]);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md mt-6">
            <h2 className="text-xl font-bold mb-4">Add Expense</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Amount</label>
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Paid By</label>
                    <select
                        value={paidBy}
                        onChange={(e) => setPaidBy(e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        required
                    >
                        <option value="">Select Member</option>
                        {currentGroup.members.map(member => (
                            <option key={member._id} value={member._id}>{member.name}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Split Among</label>
                    <div className="grid grid-cols-2 gap-2">
                        {currentGroup.members.map(member => (
                            <label key={member._id} className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    checked={participants.includes(member._id)}
                                    onChange={() => handleParticipantChange(member._id)}
                                    className="rounded text-blue-600"
                                />
                                <span>{member.name}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <SplitPreview amount={amount} participants={participants} />

                <button
                    type="submit"
                    className="w-full bg-green-500 text-white font-bold py-2 px-4 rounded hover:bg-green-600 transition"
                >
                    Add Expense
                </button>
            </form>
        </div>
    );
};

export default AddExpense;
