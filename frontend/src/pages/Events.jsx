import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Clock, Tag, ExternalLink, Plus, MessageCircle } from 'lucide-react';

const Events = () => {
    const [events, setEvents] = useState([]);
    const [filter, setFilter] = useState('All');
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [newEvent, setNewEvent] = useState({ title: '', date: '', time: '', venue: '', category: 'Tech' });
    const userRole = localStorage.getItem('role') || 'Student';
    const currentUser = JSON.parse(localStorage.getItem('user')) || { fullName: 'Admin' };
    const [dummyEvents] = useState([
        { _id: '1', title: 'Tech Symposium 2026', date: '2026-03-10', time: '10:00 AM', venue: 'Main Auditorium', category: 'Tech', createdBy: { fullName: 'Jane Doe' } },
        { _id: '2', title: 'Fresher Mixer Party', date: '2026-03-05', time: '06:00 PM', venue: 'Student Center', category: 'Social', createdBy: { fullName: 'Campus Captain' } },
        { _id: '3', title: 'Hackathon Info Session', date: '2026-03-08', time: '02:00 PM', venue: 'Lab 3', category: 'Tech', createdBy: { fullName: 'Coding Club' } },
        { _id: '4', title: 'Battle of the Bands', date: '2026-03-15', time: '07:30 PM', venue: 'Open Grounds', category: 'Cultural', createdBy: { fullName: 'Music Society' } },
    ]);

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/events');
            if (res.ok) {
                const data = await res.json();
                setEvents(data.length > 0 ? data : dummyEvents);
            } else {
                setEvents(dummyEvents);
            }
        } catch {
            setEvents(dummyEvents);
        }
        setLoading(false);
    };

    const handleCreateEvent = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5000/api/events', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ ...newEvent, createdBy: currentUser }),
            });

            if (res.ok) {
                const created = await res.json();

                // If filter is currently active and doesn't match new event, maybe we should switch to 'All'
                if (filter !== 'All' && filter !== created.category) {
                    setFilter('All');
                }

                // Append instead of prepend so the layout structure remains stable or sort by date
                setEvents(prev => [...prev, created].sort((a, b) => new Date(a.date) - new Date(b.date)));

                setShowModal(false);
                setNewEvent({ title: '', date: '', time: '', venue: '', category: 'Tech' });
            } else {
                console.error("Failed to create event:", await res.text());
                alert("Failed to create event. Are you logged in?");
            }
        } catch (err) {
            console.error(err);
            alert("Network error while creating event.");
        }
    };

    const categories = ['All', 'Tech', 'Social', 'Cultural', 'Sports', 'Academic'];

    const filteredEvents = filter === 'All' ? events : events.filter(e => e.category === filter);

    return (
        <div className="animate-fade-in" style={{ padding: '1rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>Discover Events</h1>
                    <p style={{ color: 'var(--text-light)', fontSize: '1.1rem' }}>Never miss out on what's happening on campus</p>
                </div>

                {(userRole === 'Club Lead' || userRole === 'Campus Captain' || userRole === 'Admin') && (
                    <button onClick={() => setShowModal(true)} className="btn btn-secondary animate-slide-up stagger-1" style={{ borderRadius: 'var(--radius-pill)', padding: '10px 20px' }}>
                        <Plus size={20} /> Create Event
                    </button>
                )}
            </div>

            <div className="animate-slide-up stagger-2" style={{ background: 'white', border: '1px solid var(--event-border)', borderRadius: 'var(--radius-pill)', padding: '10px 15px', display: 'flex', gap: '10px', overflowX: 'auto', marginBottom: '2rem', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`category-pill ${filter === cat ? 'active' : ''}`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="text-center" style={{ padding: '4rem' }}>
                    <div style={{ display: 'inline-block', width: '40px', height: '40px', border: '4px solid var(--primary-color)', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
                    {filteredEvents.map((event, index) => (
                        <div key={event._id} className={`event-card animate-slide-up stagger-${(index % 4) + 1}`}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                <span style={{ background: 'var(--primary-color)', color: 'var(--text-dark)', padding: '4px 12px', borderRadius: '16px', fontSize: '0.8rem', fontWeight: 700 }}>
                                    {event.category}
                                </span>
                                <span style={{ background: '#eff6ff', padding: '6px', borderRadius: '50%', color: 'var(--secondary-color)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="Invite Friends for Rewards!">
                                    <Tag size={14} style={{ transform: 'rotate(90deg)' }} />
                                </span>
                            </div>

                            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, margin: '5px 0', color: 'var(--text-dark)' }}>{event.title}</h3>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', color: 'var(--text-light)', fontSize: '0.95rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Calendar size={18} color="var(--text-light)" /> <span>{new Date(event.date).toLocaleDateString()}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Clock size={18} color="var(--text-light)" /> <span>{event.time}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <MapPin size={18} color="var(--text-light)" /> <span>{event.venue}</span>
                                </div>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '20px' }}>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-light)', fontWeight: 500 }}>
                                    By <strong style={{ color: 'var(--text-dark)' }}>{event.createdBy?.fullName || 'Admin'}</strong>
                                </div>
                            </div>
                        </div>
                    ))}

                    {filteredEvents.length === 0 && (
                        <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--text-light)' }}>
                            No events found for this category.
                        </div>
                    )}
                </div>
            )}
            {showModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
                    <div className="glass-card animate-slide-up" style={{ width: '100%', maxWidth: '500px', padding: '2rem', background: 'white' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Create New Event</h2>
                            <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--text-light)' }}>&times;</button>
                        </div>

                        <form onSubmit={handleCreateEvent}>
                            <div className="input-group">
                                <label className="input-label">Event Title</label>
                                <input type="text" className="input-field" required value={newEvent.title} onChange={e => setNewEvent({ ...newEvent, title: e.target.value })} placeholder="e.g. Intro to Machine Learning" />
                            </div>

                            <div style={{ display: 'flex', gap: '15px' }}>
                                <div className="input-group" style={{ flex: 1 }}>
                                    <label className="input-label">Date</label>
                                    <input type="date" className="input-field" required value={newEvent.date} onChange={e => setNewEvent({ ...newEvent, date: e.target.value })} />
                                </div>
                                <div className="input-group" style={{ flex: 1 }}>
                                    <label className="input-label">Time</label>
                                    <input type="time" className="input-field" required value={newEvent.time} onChange={e => setNewEvent({ ...newEvent, time: e.target.value })} />
                                </div>
                            </div>

                            <div className="input-group">
                                <label className="input-label">Venue / Place</label>
                                <input type="text" className="input-field" required value={newEvent.venue} onChange={e => setNewEvent({ ...newEvent, venue: e.target.value })} placeholder="e.g. Main Auditorium" />
                            </div>

                            <div className="input-group">
                                <label className="input-label">Category</label>
                                <select className="input-field" value={newEvent.category} onChange={e => setNewEvent({ ...newEvent, category: e.target.value })}>
                                    {categories.filter(c => c !== 'All').map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>

                            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                                <button type="button" onClick={() => setShowModal(false)} className="btn btn-outline" style={{ flex: 1 }}>Cancel</button>
                                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Publish Event</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Events;
