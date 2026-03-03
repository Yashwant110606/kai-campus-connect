import React, { useState, useEffect } from 'react';
import { TrendingUp, Users, Calendar, Award } from 'lucide-react';

const Dashboard = () => {
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/analytics');
                if (res.ok) {
                    const data = await res.json();
                    setAnalytics(data);
                }
            } catch (err) {
                console.error("Failed to fetch analytics:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, []);

    // Prepare data
    const stats = [
        { label: 'Events Posted', value: analytics?.eventsPosted || '0', icon: Calendar, color: '#3b82f6', trend: 'Live count' },
        { label: 'Registrations Received', value: analytics?.registrationsReceived || '0', icon: Users, color: '#10b981', trend: 'Live count' },
        { label: 'Community Members Joined', value: analytics?.communityMembersJoined || '0', icon: TrendingUp, color: '#8b5cf6', trend: 'Live count' }
    ];

    return (
        <div className="animate-fade-in" style={{ padding: '1rem 0' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>Captains Dashboard</h1>
                <p style={{ color: 'var(--text-light)', fontSize: '1.1rem' }}>Data-driven insights and overview of campus engagement metrics.</p>
            </div>

            {loading ? (
                <div className="text-center" style={{ padding: '4rem' }}>
                    <div style={{ display: 'inline-block', width: '40px', height: '40px', border: '4px solid var(--primary-color)', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                    {stats.map((stat, i) => {
                        const Icon = stat.icon;
                        return (
                            <div key={i} className={`glass-card animate-slide-up stagger-${i + 1}`} style={{ padding: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                                    <div style={{ background: `${stat.color}15`, padding: '10px', borderRadius: '10px' }}>
                                        <Icon size={24} color={stat.color} />
                                    </div>
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '2rem', fontWeight: 800, margin: 0 }}>{stat.value}</h3>
                                    <p style={{ color: 'var(--text-dark)', fontWeight: 600, margin: '5px 0' }}>{stat.label}</p>
                                    <p style={{ color: 'var(--text-light)', fontSize: '0.85rem', margin: 0 }}>{stat.trend}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
                <div className="glass-card animate-slide-up stagger-4" style={{ padding: '2rem' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '20px' }}>Recent Activity & Referrals</h3>
                    <div style={{ background: 'rgba(255,255,255,0.5)', borderRadius: '12px', padding: '1rem' }}>
                        {/* Mock leaderboard/activity list */}
                        {[
                            { name: 'Alice Smith', action: 'referred 5 friends to Tech Symposium', time: '2 hours ago' },
                            { name: 'Bob Johnson', action: 'created the Chess Club community link', time: '5 hours ago' },
                            { name: 'Carol Williams', action: 'registered 50 attendees for Music Festival', time: '1 day ago' },
                        ].map((ac, idx) => (
                            <div key={idx} style={{ padding: '12px 0', borderBottom: idx !== 2 ? '1px solid var(--glass-border)' : 'none', display: 'flex', justifyContent: 'space-between' }}>
                                <div>
                                    <strong>{ac.name}</strong> <span style={{ color: 'var(--text-light)' }}>{ac.action}</span>
                                </div>
                                <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>{ac.time}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
