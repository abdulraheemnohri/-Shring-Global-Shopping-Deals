import { useState, useEffect } from 'react';

const useDeals = () => {
    const [deals, setDeals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('/api/deals')
            .then((res) => res.json())
            .then((data) => {
                setDeals(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err);
                setLoading(false);
            });
    }, []);

    return { deals, loading, error };
};

export default useDeals;
