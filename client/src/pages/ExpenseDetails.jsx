import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useGroup } from '../context/GroupContext';
import AddMember from '../components/AddMember';
import AddExpense from '../components/AddExpense';
import ExpenseList from '../components/ExpenseList';

const ExpenseDetails = () => {
    const { id } = useParams();
    const { currentGroup, fetchGroup, fetchExpenses, expenses, loading } = useGroup();
    const [showAddMember, setShowAddMember] = useState(false);
    const [showAddExpense, setShowAddExpense] = useState(false);

    useEffect(() => {
        fetchGroup(id);
        fetchExpenses(id);
    }, [id]);

    if (loading || !currentGroup) return <div className="p-4">Loading...</div>;

    return (
        <div className="container mx-auto p-4 pb-20">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">{currentGroup.name}</h1>
                <Link to={`/settlement/${id}`} className="bg-purple-600 text-white px-4 py-2 rounded shadow hover:bg-purple-700">
                    Settle Up
                </Link>
            </div>

            <div className="bg-white p-4 rounded-lg shadow mb-6">
                <h3 className="font-semibold text-gray-700 mb-2">Members</h3>
                <div className="flex flex-wrap gap-2">
                    {currentGroup.members.map(m => (
                        <span key={m._id} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                            {m.name}
                        </span>
                    ))}
                    <button onClick={() => setShowAddMember(!showAddMember)} className="text-blue-500 text-sm hover:underline ml-2">
                        {showAddMember ? 'Cancel' : '+ Add Member'}
                    </button>
                </div>
                {showAddMember && <AddMember />}
            </div>

            <button 
                onClick={() => setShowAddExpense(!showAddExpense)}
                className="w-full bg-blue-500 text-white py-3 rounded-lg shadow-md font-bold text-lg mb-6 sticky top-4 z-10"
            >
                {showAddExpense ? 'Close Expense Form' : '+ Add Expense'}
            </button>

            {showAddExpense && <AddExpense />}

            <ExpenseList expenses={expenses} />
        </div>
    );
};

export default ExpenseDetails;
