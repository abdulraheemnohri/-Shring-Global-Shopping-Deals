import React from 'react';
import useDeals from '../hooks/useDeals';
import DealCard from '../components/DealCard';

const Deals = () => {
    const { deals, loading, error } = useDeals();

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;

    return (
        <div className="container mx-auto p-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {deals.map((deal) => (
                    <DealCard key={deal.id} deal={deal} />
                ))}
            </div>
        </div>
    );
};

export default Deals;
