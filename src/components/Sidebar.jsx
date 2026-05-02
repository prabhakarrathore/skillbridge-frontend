import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Layout, Search, Mail, Settings, LogOut, BookOpen, User, Moon, Sun } from 'lucide-react';
import toast from 'react-hot-toast';
import { useTheme } from '../context/ThemeContext';

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const { isDark, toggleTheme } = useTheme();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Logged out');
    navigate('/login');
  };

  const NavItem = ({ to, icon: Icon, label }) => {
    const isActive = location.pathname === to;
    return (
      <Link to={to} style={{
        display: 'flex', alignItems: 'center', gap: '1rem',
        padding: '0.75rem 1rem', borderRadius: '0.75rem',
        color: isActive ? '#fff' : 'var(--text-secondary)',
        background: isActive ? 'var(--primary-color)' : 'transparent',
        textDecoration: 'none', fontWeight: 500, transition: 'all 0.2s'
      }}>
        <Icon size={20} /> {label}
      </Link>
    );
  };

  return (
    <div className="global-sidebar">
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 3rem 1rem', textDecoration: 'none' }}>
        <div style={{ background: 'var(--primary-color)', width: '24px', height: '24px', borderRadius: '4px', transform: 'rotate(45deg)' }}></div>
        <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>SkillBridge<span style={{color: '#f97316'}}>.</span></h2>
      </Link>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
        <NavItem to="/" icon={BookOpen} label="Home" />
        <NavItem to="/search" icon={Search} label="Explore Teachers" />
        {token && (
          <>
            <NavItem to="/dashboard" icon={Layout} label="Dashboard" />
            <NavItem to="/messages" icon={Mail} label="Messages" />
            <NavItem to="/profile" icon={Settings} label="Settings" />
          </>
        )}
      </nav>

      <div style={{ marginTop: 'auto' }}>
        {token ? (
          <>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button onClick={toggleTheme} title="Toggle Theme" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', background: 'transparent', border: 'none', cursor: 'pointer', borderRadius: '0.5rem', transition: 'all 0.2s', background: 'rgba(0,0,0,0.05)' }}>
                {isDark ? <Sun size={20} color="var(--text-primary)" /> : <Moon size={20} color="var(--text-primary)" />}
              </button>
              <button onClick={handleLogout} style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 1rem', background: 'transparent', border: 'none', color: '#ef4444', fontWeight: 500, cursor: 'pointer', textAlign: 'left', borderRadius: '0.5rem', transition: 'background 0.2s' }}>
                <LogOut size={20} /> Log Out
              </button>
            </div>
          </>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
              <button onClick={toggleTheme} title="Toggle Theme" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', background: 'rgba(0,0,0,0.05)', border: 'none', cursor: 'pointer', borderRadius: '50%', transition: 'all 0.2s' }}>
                {isDark ? <Sun size={20} color="var(--text-primary)" /> : <Moon size={20} color="var(--text-primary)" />}
              </button>
            </div>
            <Link to="/login" className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>Login</Link>
            <Link to="/signup" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Sign Up</Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default Sidebar;
