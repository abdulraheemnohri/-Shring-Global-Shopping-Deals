import React, { useState, useEffect } from 'react';

const SettingsPanel = () => {
    const [settings, setSettings] = useState({
        affiliate_id: '',
        proxy_list: '',
        vpn_api_key: '',
        schedule_interval: '',
    });

    useEffect(() => {
        fetch('/api/admin/settings')
            .then((res) => res.json())
            .then((data) => setSettings(data));
    }, []);

    const handleChange = (e) => {
        setSettings({ ...settings, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        fetch('/api/admin/settings', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(settings),
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label>Affiliate ID</label>
                <input type="text" name="affiliate_id" value={settings.affiliate_id} onChange={handleChange} />
            </div>
            <div>
                <label>Proxy List</label>
                <textarea name="proxy_list" value={settings.proxy_list} onChange={handleChange}></textarea>
            </div>
            <div>
                <label>VPN API Key</label>
                <input type="text" name="vpn_api_key" value={settings.vpn_api_key} onChange={handleChange} />
            </div>
            <div>
                <label>Schedule Interval</label>
                <input type="text" name="schedule_interval" value={settings.schedule_interval} onChange={handleChange} />
            </div>
            <button type="submit">Save Settings</button>
        </form>
    );
};

export default SettingsPanel;
