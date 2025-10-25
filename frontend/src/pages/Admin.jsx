import React from 'react';
import SettingsPanel from '../components/SettingsPanel';

const Admin = () => {
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>
            <SettingsPanel />
        </div>
    );
};

export default Admin;
