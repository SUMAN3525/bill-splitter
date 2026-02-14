import React from 'react';
import { calculateSplit } from '../utils/calculateSplit';

const SplitPreview = ({ amount, participants }) => {
    const splitAmount = calculateSplit(amount, participants);

    if (!amount || participants.length === 0) return null;

    return (
        <div className="mt-2 p-2 bg-gray-100 rounded text-sm text-gray-700">
            <p>Each person pays: <span className="font-bold">₹{splitAmount}</span></p>
            <p className="text-xs text-gray-500">{participants.length} people involved</p>
        </div>
    );
};

export default SplitPreview;
