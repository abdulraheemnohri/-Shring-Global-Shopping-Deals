import React from 'react';

const CountrySelector = ({ countries, selectedCountry, setSelectedCountry }) => {
    return (
        <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
        >
            <option value="">All Countries</option>
            {countries.map((country) => (
                <option key={country.id} value={country.name}>
                    {country.name}
                </option>
            ))}
        </select>
    );
};

export default CountrySelector;
