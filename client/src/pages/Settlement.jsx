import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useGroup } from '../context/GroupContext';
import SettlementCard from '../components/SettlementCard';

const Settlement = () => {
    const { id } = useParams();
    const { fetchSettlement, settlement, loading } = useGroup();

    useEffect(() => {
       fetchSettlement(id);
    }, [id]);

    return (
        <div className="container mx-auto p-4">
             <Link to={`/group/${id}`} className="text-blue-500 hover:underline mb-4 block">&larr; Back to Group</Link>
             <h1 className="text-2xl font-bold mb-6">Settlement Plan</h1>
             
             {loading ? <p>Calculating...</p> : (
                 settlement.length === 0 ? (
                     <p className="text-center text-gray-600 mt-10">No debts to settle! All squared up.</p>
                 ) : (
                     <div className="max-w-md mx-auto">
                        {settlement.map((s, index) => (
                            <SettlementCard key={index} from={s.from} to={s.to} amount={s.amount} />
                        ))}
                     </div>
                 )
             )}
        </div>
    );
};

export default Settlement;
