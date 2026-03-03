import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass } from 'lucide-react';

const Signup = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        year: '1st Year',
        role: 'Student'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await fetch('http://localhost:5000/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('role', data.user.role);
                localStorage.setItem('user', JSON.stringify(data.user));
                navigate('/');
            } else {
                setError(data.message || 'Signup failed');
            }
        } catch (err) {
            setError('Network error. Is the server running?');
        }
        setLoading(false);
    };

    return (
        <div className="auth-page-bg">
            <div className="glass-card animate-slide-up" style={{ width: '100%', maxWidth: '450px', padding: '2.5rem' }}>
                <div className="text-center mb-6">
                    <div style={{ display: 'inline-block', background: '#fff', padding: '12px', borderRadius: '50%', marginBottom: '16px' }}>
                        <Compass size={32} color="var(--secondary-color)" />
                    </div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Create Account</h1>
                    <p style={{ color: 'var(--text-light)', marginTop: '8px' }}>Join the campus community hub today</p>
                </div>

                {error && <div style={{ background: '#fee2e2', color: '#dc2626', padding: '10px', borderRadius: '8px', marginBottom: '20px', textAlign: 'center' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label className="input-label">Full Name</label>
                        <input type="text" name="fullName" className="input-field" placeholder="John Doe" value={formData.fullName} onChange={handleChange} required />
                    </div>

                    <div className="input-group">
                        <label className="input-label">Email</label>
                        <input type="email" name="email" className="input-field" placeholder="student@university.edu" value={formData.email} onChange={handleChange} required />
                    </div>

                    <div className="input-group">
                        <label className="input-label">Password</label>
                        <input type="password" name="password" className="input-field" placeholder="••••••••" value={formData.password} onChange={handleChange} required minLength="6" />
                    </div>

                    <div style={{ display: 'flex', gap: '15px' }}>
                        <div className="input-group" style={{ flex: 1 }}>
                            <label className="input-label">Year</label>
                            <select name="year" className="input-field" value={formData.year} onChange={handleChange}>
                                <option value="1st Year">1st Year</option>
                                <option value="2nd Year">2nd Year</option>
                                <option value="3rd Year">3rd Year</option>
                                <option value="4th Year">4th Year</option>
                            </select>
                        </div>

                        <div className="input-group" style={{ flex: 1 }}>
                            <label className="input-label">I am a</label>
                            <select name="role" className="input-field" value={formData.role} onChange={handleChange}>
                                <option value="Student">Student</option>
                                <option value="Club Lead">Club Lead</option>
                                <option value="Campus Captain">Campus Captain</option>
                            </select>
                        </div>
                    </div>

                    <button type="submit" className="btn btn-secondary" style={{ width: '100%', padding: '16px', fontSize: '1.1rem', marginTop: '10px' }} disabled={loading}>
                        {loading ? 'Creating Account...' : 'Create Account'}
                    </button>
                </form>

                <p className="text-center mt-6" style={{ color: 'var(--text-light)' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--secondary-hover)', fontWeight: 600, textDecoration: 'none' }}>Log In</Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
