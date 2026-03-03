import React, { useState, useEffect } from 'react';
import { User, Mail, Calendar, Award, Shield, BookOpen, Clock } from 'lucide-react';

const Profile = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch user from local storage
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        } else {
            // Fallback dummy user if not found
            setUser({
                fullName: 'Student',
                email: 'student@example.com',
                year: '1st Year',
                role: 'Student',
                createdAt: new Date()
            });
        }
        setLoading(false);
    }, []);

    if (loading) {
        return (
            <div className="text-center" style={{ padding: '4rem' }}>
                <div style={{ display: 'inline-block', width: '40px', height: '40px', border: '4px solid var(--primary-color)', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
            </div>
        );
    }

    if (!user) {
        return <div style={{ padding: '2rem', textAlign: 'center' }}>User not found. Please log in.</div>;
    }

    // Determine icon based on role
    const RoleIcon = () => {
        if (user.role === 'Admin') return <Shield size={18} />;
        if (user.role === 'Campus Captain' || user.role === 'Club Lead') return <Award size={18} />;
        return <BookOpen size={18} />;
    };

    return (
        <div className="animate-fade-in" style={{ padding: '2rem 5%', maxWidth: '800px', margin: '0 auto' }}>
            <div className="glass-card animate-slide-up stagger-1" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', background: 'white', borderRadius: '20px' }}>

                {/* Avatar */}
                <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', boxShadow: '0 10px 25px rgba(59, 130, 246, 0.3)' }}>
                    <User size={60} color="white" />
                </div>

                {/* Name */}
                <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '0.5rem' }}>
                    {user.fullName}
                </h1>

                {/* Role Badge */}
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--secondary-color)', color: 'white', padding: '6px 16px', borderRadius: 'var(--radius-pill)', fontSize: '0.9rem', fontWeight: 600, marginBottom: '2rem' }}>
                    <RoleIcon /> {user.role}
                </div>

                <div style={{ width: '100%', height: '1px', background: 'var(--glass-border)', marginBottom: '2rem' }}></div>

                {/* Details Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', width: '100%', textAlign: 'left' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
                        <div style={{ padding: '10px', background: '#eff6ff', borderRadius: '10px', color: 'var(--secondary-color)' }}>
                            <Mail size={24} />
                        </div>
                        <div>
                            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-light)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Email Address</p>
                            <p style={{ margin: '5px 0 0', fontSize: '1.1rem', color: 'var(--text-dark)', fontWeight: 500 }}>{user.email}</p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
                        <div style={{ padding: '10px', background: '#eff6ff', borderRadius: '10px', color: 'var(--secondary-color)' }}>
                            <BookOpen size={24} />
                        </div>
                        <div>
                            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-light)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Current Year</p>
                            <p style={{ margin: '5px 0 0', fontSize: '1.1rem', color: 'var(--text-dark)', fontWeight: 500 }}>{user.year || 'Not specified'}</p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
                        <div style={{ padding: '10px', background: '#eff6ff', borderRadius: '10px', color: 'var(--secondary-color)' }}>
                            <Calendar size={24} />
                        </div>
                        <div>
                            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-light)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Member Since</p>
                            <p style={{ margin: '5px 0 0', fontSize: '1.1rem', color: 'var(--text-dark)', fontWeight: 500 }}>
                                {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : new Date().toLocaleDateString()}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
