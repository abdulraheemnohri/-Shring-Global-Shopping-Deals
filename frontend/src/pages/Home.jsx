import React, { useState } from 'react';
import useDeals from '../hooks/useDeals';
import DealCard from '../components/DealCard';
import CountrySelector from '../components/CountrySelector';
import SearchBar from '../components/SearchBar';

const Home = () => {
    const { deals, loading, error } = useDeals();
    const [selectedCountry, setSelectedCountry] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredDeals = deals
        .filter((deal) => (selectedCountry ? deal.country === selectedCountry : true))
        .filter((deal) => (searchTerm ? deal.title.toLowerCase().includes(searchTerm.toLowerCase()) : true));

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;

    return (
        <div className="container mx-auto p-4">
            <div className="flex justify-between mb-4">
                <CountrySelector
                    countries={[{ id: 1, name: 'USA' }, { id: 2, name: 'Canada' }]} // Placeholder
                    selectedCountry={selectedCountry}
                    setSelectedCountry={setSelectedCountry}
                />
                <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredDeals.map((deal) => (
                    <DealCard key={deal.id} deal={deal} />
                ))}
            </div>
        </div>
    );
};

export default Home;
