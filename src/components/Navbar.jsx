import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Search as SearchIcon, User, LogOut, Settings, Bell, MessageSquare } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../api';

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  
  const [notifications, setNotifications] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    if (token) {
      api.get('/notifications', {
        headers: { Authorization: `Bearer ${token}` }
      }).then(res => setNotifications(res.data)).catch(console.error);
    }
  }, [token]);

  const markAsRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNotifications(notifications.map(n => n._id === id ? { ...n, read: true } : n));
    } catch (err) {
      console.error(err);
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <BookOpen size={28} color="#6366f1" />
        <span>SkillBridge</span>
      </Link>
      
      <div className="nav-links">
        <Link to="/search" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <SearchIcon size={18} /> Explore
        </Link>
        
        {token ? (
          <>
            <div style={{ position: 'relative' }}>
              <button 
                onClick={() => setShowDropdown(!showDropdown)} 
                className="nav-link" 
                style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
              >
                <Bell size={18} />
                {unreadCount > 0 && (
                  <span style={{ position: 'absolute', top: '-5px', right: '-5px', background: 'red', color: 'white', borderRadius: '50%', padding: '0 5px', fontSize: '10px', fontWeight: 'bold' }}>
                    {unreadCount}
                  </span>
                )}
              </button>
              
              {showDropdown && (
                <div className="card" style={{ position: 'absolute', top: '100%', right: '0', width: '300px', marginTop: '0.5rem', zIndex: 100, padding: '1rem' }}>
                  <h4 style={{ margin: '0 0 1rem 0' }}>Notifications</h4>
                  {notifications.length === 0 ? (
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>No notifications</p>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '300px', overflowY: 'auto' }}>
                      {notifications.map(n => (
                        <div 
                          key={n._id} 
                          onClick={() => { if(!n.read) markAsRead(n._id) }}
                          style={{ 
                            padding: '0.75rem', 
                            background: n.read ? 'rgba(255,255,255,0.05)' : 'rgba(99, 102, 241, 0.1)', 
                            borderRadius: '0.25rem',
                            cursor: n.read ? 'default' : 'pointer'
                          }}
                        >
                          <p style={{ margin: 0, fontSize: '0.85rem', color: n.read ? 'var(--text-secondary)' : 'white' }}>{n.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <Link to="/dashboard" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <User size={18} /> Dashboard
            </Link>
            <Link to="/messages" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MessageSquare size={18} /> Chat
            </Link>
            <Link to="/profile" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Settings size={18} /> Profile
            </Link>
            <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>
              <LogOut size={16} /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/signup" className="btn btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
