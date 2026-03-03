import React, { useState, useEffect } from 'react';
import { Users, ExternalLink, MessageCircle, Send, Plus } from 'lucide-react';

const Clubs = () => {
    const [clubs, setClubs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [joinedClubs, setJoinedClubs] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [newClub, setNewClub] = useState({ name: '', description: '', whatsapp: '' });
    const userRole = localStorage.getItem('role') || 'Student';
    const currentUser = JSON.parse(localStorage.getItem('user')) || { fullName: 'Admin' };

    const [dummyClubs] = useState([
        { _id: '1', name: 'Coding Club', description: 'A community for developers, competitive programmers, and tech enthusiasts.', membersCount: 142, communityLinks: { whatsapp: '#' } },
        { _id: '2', name: 'Film & Photography', description: 'Capture moments and create magic. For all aspiring filmmakers and photographers.', membersCount: 89, communityLinks: { whatsapp: '#' } },
        { _id: '3', name: 'Debate Society', description: 'Speak your mind, argue with logic. Weekly sessions and mock MUNs.', membersCount: 56, communityLinks: { whatsapp: '#' } },
    ]);

    useEffect(() => {
        fetchClubs();
    }, []);

    const handleJoinClub = (clubId) => {
        if (!joinedClubs.includes(clubId)) {
            setJoinedClubs([...joinedClubs, clubId]);
            // In a real app we'd also call an API to add user to club
        }
    };

    const handleCreateClub = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5000/api/clubs', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    name: newClub.name,
                    description: newClub.description,
                    communityLinks: { whatsapp: newClub.whatsapp },
                    createdBy: currentUser
                }),
            });
            if (res.ok) {
                const created = await res.json();
                setClubs(prev => [...prev, created]);
                setShowModal(false);
                setNewClub({ name: '', description: '', whatsapp: '' });
            } else {
                console.error("Failed to create club:", await res.text());
                alert("Failed to create club. Are you logged in with the correct role?");
            }
        } catch (err) {
            console.error(err);
            alert("Network error while creating club.");
        }
    };

    const fetchClubs = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/clubs');
            if (res.ok) {
                const data = await res.json();
                setClubs(data.length > 0 ? data : dummyClubs);
            } else {
                setClubs(dummyClubs);
            }
        } catch {
            setClubs(dummyClubs);
        }
        setLoading(false);
    };

    return (
        <div className="animate-fade-in" style={{ padding: '1rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>Campus Communities</h1>
                    <p style={{ color: 'var(--text-light)', fontSize: '1.1rem' }}>One-tap joins for WhatsApp. Zero friction.</p>
                </div>

                {(userRole === 'Club Lead' || userRole === 'Campus Captain' || userRole === 'Admin') && (
                    <button onClick={() => setShowModal(true)} className="btn btn-secondary animate-slide-up stagger-1" style={{ borderRadius: 'var(--radius-pill)', padding: '10px 20px' }}>
                        <Plus size={20} /> Create Club
                    </button>
                )}
            </div>

            {loading ? (
                <div className="text-center" style={{ padding: '4rem' }}>
                    <div style={{ display: 'inline-block', width: '40px', height: '40px', border: '4px solid var(--primary-color)', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
                    {clubs.map((club, index) => (
                        <div key={club._id} className={`glass-card animate-slide-up stagger-${(index % 4) + 1}`} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{ background: 'var(--secondary-color)', padding: '12px', borderRadius: '12px', display: 'inline-block' }}>
                                    <Users size={28} color="white" />
                                </div>
                                <span style={{ fontWeight: 600, color: 'var(--text-light)', fontSize: '0.9rem' }}>
                                    {club.membersCount} Members
                                </span>
                            </div>

                            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '5px 0' }}>{club.name}</h3>
                            <p style={{ color: 'var(--text-light)', flex: 1 }}>{club.description}</p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: 'auto', paddingTop: '15px', borderTop: '1px solid var(--glass-border)' }}>
                                <button className="btn" style={{ flex: 1, background: '#25D366', color: 'white', fontSize: '0.9rem', padding: '10px' }} onClick={() => window.open(club.communityLinks?.whatsapp || '#', '_blank')}>
                                    <MessageCircle size={16} /> WhatsApp
                                </button>

                                {userRole === 'Student' && (
                                    joinedClubs.includes(club._id) ? (
                                        <div style={{ padding: '10px', textAlign: 'center', background: '#dcfce7', color: '#166534', borderRadius: 'var(--radius-pill)', fontSize: '0.9rem', fontWeight: 600 }}>
                                            Successfully joined the club!
                                        </div>
                                    ) : (
                                        <button onClick={() => handleJoinClub(club._id)} className="btn btn-primary" style={{ flex: 1, fontSize: '0.9rem', padding: '10px' }}>
                                            Join Club
                                        </button>
                                    )
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
                    <div className="glass-card animate-slide-up" style={{ width: '100%', maxWidth: '500px', padding: '2rem', background: 'white' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Create New Club</h2>
                            <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--text-light)' }}>&times;</button>
                        </div>

                        <form onSubmit={handleCreateClub}>
                            <div className="input-group">
                                <label className="input-label">Club Name</label>
                                <input type="text" className="input-field" required value={newClub.name} onChange={e => setNewClub({ ...newClub, name: e.target.value })} placeholder="e.g. AI Ethics Society" />
                            </div>

                            <div className="input-group">
                                <label className="input-label">Description</label>
                                <textarea className="input-field" required rows="3" value={newClub.description} onChange={e => setNewClub({ ...newClub, description: e.target.value })} placeholder="What is this community about?"></textarea>
                            </div>

                            <div className="input-group">
                                <label className="input-label">WhatsApp Join Link</label>
                                <input type="url" className="input-field" required value={newClub.whatsapp} onChange={e => setNewClub({ ...newClub, whatsapp: e.target.value })} placeholder="https://chat.whatsapp.com/..." />
                            </div>

                            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                                <button type="button" onClick={() => setShowModal(false)} className="btn btn-outline" style={{ flex: 1 }}>Cancel</button>
                                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Create Club</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Clubs;
