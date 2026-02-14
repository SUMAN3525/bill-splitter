import React from 'react';

const ExpenseList = ({ expenses }) => {
    if (!expenses || expenses.length === 0) {
        return <div className="text-gray-500 mt-4 text-center">No expenses yet.</div>;
    }

    return (
        <div className="mt-6 flex flex-col gap-3">
            <h3 className="text-lg font-semibold">Expenses</h3>
            {expenses.map(expense => (
                <div key={expense._id} className="bg-white p-4 rounded-lg shadow border-l-4 border-blue-500 flex justify-between items-center">
                    <div>
                        <h4 className="font-bold text-gray-800">{expense.title}</h4>
                        <p className="text-sm text-gray-600">
                            Paid by <span className="font-medium text-black">{expense.paidBy?.name || 'Unknown'}</span>
                        </p>
                    </div>
                    <div className="text-right">
                        <span className="block font-bold text-lg">₹{expense.amount}</span>
                        <span className="text-xs text-gray-500">
                            for {expense.participants?.length} people
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ExpenseList;
