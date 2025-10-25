import React from 'react';

const DealCard = ({ deal }) => {
    return (
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden">
            <img className="w-full h-48 object-cover" src={deal.image} alt={deal.title} />
            <div className="p-4">
                <h3 className="font-bold text-lg mb-2">{deal.title}</h3>
                <div className="flex justify-between items-center">
                    <span className="text-gray-900 dark:text-white font-bold">{deal.price}</span>
                    <span className="bg-red-500 text-white text-xs font-semibold px-2.5 py-0.5 rounded">{deal.discount}</span>
                </div>
                <a href={deal.url} target="_blank" rel="noopener noreferrer" className="mt-4 block text-center bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                    View Deal
                </a>
            </div>
        </div>
    );
};

export default DealCard;
