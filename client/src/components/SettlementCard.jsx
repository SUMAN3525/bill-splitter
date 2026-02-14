import React from 'react';

const SettlementCard = ({ from, to, amount }) => {
    return (
        <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200 flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
                <div className="font-bold text-red-500">{from}</div>
                <div className="text-gray-400">pays</div>
                <div className="font-bold text-green-500">{to}</div>
            </div>
            <div className="text-xl font-bold text-gray-800">
                ₹{amount}
            </div>
        </div>
    );
};

export default SettlementCard;
