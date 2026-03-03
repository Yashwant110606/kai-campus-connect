import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, UserPlus, LogOut, Home, Compass, Users, LayoutDashboard, MessageSquare, User } from 'lucide-react';

const Navbar = () => {
    const navigate = useNavigate();
    // Simplified auth state for now
    const isAuthenticated = localStorage.getItem('token');
    const userRole = localStorage.getItem('role') || 'Student';

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <nav className="navbar glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 5%' }}>
            <Link to="/" className="nav-brand" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-dark)', textDecoration: 'none' }}>
                Campus<span style={{ color: 'var(--primary-color)' }}>Connect</span>
            </Link>

            <div className="nav-links">
                {isAuthenticated && (
                    <>
                        <Link to="/" className="nav-link"><Home size={18} className="inline mr-1" /> Home</Link>
                        <Link to="/events" className="nav-link"><Compass size={18} className="inline mr-1" /> Events</Link>
                        <Link to="/clubs" className="nav-link"><Users size={18} className="inline mr-1" /> Communities</Link>
                        <Link to="/ask-kai" className="nav-link"><MessageSquare size={18} className="inline mr-1" /> Ask Kai</Link>
                        <Link to="/profile" className="nav-link"><User size={18} className="inline mr-1" /> Profile</Link>
                    </>
                )}

                {isAuthenticated && (userRole === 'Campus Captain' || userRole === 'Admin') && (
                    <Link to="/dashboard" className="nav-link"><LayoutDashboard size={18} className="inline mr-1" /> Dashboard</Link>
                )}
            </div>

            <div className="nav-actions">
                {isAuthenticated ? (
                    <button onClick={handleLogout} className="btn btn-outline animate-fade-in" style={{ padding: '8px 16px', fontSize: '0.9rem', borderRadius: 'var(--radius-pill)' }}>
                        <LogOut size={16} /> Logout
                    </button>
                ) : (
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <Link to="/login" className="btn btn-outline animate-fade-in" style={{ padding: '8px 20px', fontSize: '0.95rem', borderRadius: 'var(--radius-pill)', borderColor: 'var(--text-dark)' }}>
                            <LogIn size={16} /> Login
                        </Link>
                        <Link to="/signup" className="btn btn-primary animate-fade-in" style={{ padding: '8px 20px', fontSize: '0.95rem', borderRadius: 'var(--radius-pill)' }}>
                            <UserPlus size={16} /> Sign Up
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
