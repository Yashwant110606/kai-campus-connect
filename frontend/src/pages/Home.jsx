import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Calendar, Users } from 'lucide-react';

const Home = () => {
    return (
        <div className="animate-fade-in">
            <section className="hero-section">
                <div className="hero-content stagger-1">
                    <h1>Your Campus Life,<br /> <span style={{ color: 'var(--secondary-color)' }}>All in One Place.</span></h1>
                    <p>Join clubs, discover events, get onboarded, and connect with your campus community through one unified digital hub.</p>
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <Link to="/signup" className="btn btn-primary">
                            Get Started <ArrowRight size={20} />
                        </Link>
                        <Link to="/events" className="btn btn-secondary">
                            Explore Events <Sparkles size={20} />
                        </Link>
                    </div>
                </div>

                <div className="hero-visual stagger-2 glass-card" style={{ padding: '2rem', minHeight: '400px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div className="glass-panel animate-slide-up" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ background: 'var(--primary-color)', padding: '12px', borderRadius: '12px' }}>
                            <Calendar size={28} color="#1E293B" />
                        </div>
                        <div>
                            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Tech Symposium 2026</h3>
                            <p style={{ margin: 0, color: 'var(--text-light)', fontSize: '0.9rem' }}>Tomorrow • Main Auditorium</p>
                        </div>
                    </div>

                    <div className="glass-panel animate-slide-up stagger-3" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '15px', alignSelf: 'flex-end', width: '85%' }}>
                        <div style={{ background: 'var(--secondary-color)', padding: '12px', borderRadius: '12px' }}>
                            <Users size={28} color="white" />
                        </div>
                        <div>
                            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Coding Club</h3>
                            <p style={{ margin: 0, color: 'var(--text-light)', fontSize: '0.9rem' }}>142 members joined</p>
                        </div>
                    </div>

                    <div className="glass-panel animate-slide-up stagger-4" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ background: '#38bdf8', padding: '12px', borderRadius: '12px' }}>
                            <Sparkles size={28} color="white" />
                        </div>
                        <div>
                            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Ask Kai</h3>
                            <p style={{ margin: 0, color: 'var(--text-light)', fontSize: '0.9rem' }}>"What's happening this week?"</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
