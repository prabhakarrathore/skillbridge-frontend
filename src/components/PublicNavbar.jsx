import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

function PublicNavbar() {
  const token = localStorage.getItem('token');
  const navigate = useNavigate();
  const [query, setQuery] = React.useState('');
  const { isDark, toggleTheme } = useTheme();

  const handleSearch = (e) => {
    if (e.key === 'Enter' && query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <nav className="public-nav" style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      background: 'var(--bg-color)',
      borderBottom: '1px solid var(--border-color)'
    }}>
      {/* Brand */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
        <div style={{ background: 'var(--primary-color)', width: '20px', height: '20px', borderRadius: '4px', transform: 'rotate(45deg)' }}></div>
        <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>SkillBridge<span style={{color: '#f97316'}}>.</span></h2>
      </Link>

      {/* Search */}
      <div style={{ position: 'relative', width: '300px' }}>
        <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
        <input 
          type="text" 
          placeholder="Search courses..." 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleSearch}
          style={{ 
            width: '100%', padding: '0.6rem 1rem 0.6rem 2.5rem', 
            borderRadius: '2rem', border: '1px solid var(--border-color)', 
            background: 'var(--surface-color)', color: 'var(--text-primary)',
            outline: 'none'
          }} 
        />
      </div>

      {/* Links */}
      <div className="public-nav-links" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <Link to="/search" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Courses</Link>
        <Link to="/mentors" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Mentors</Link>
        <Link to="/about" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>About</Link>
        
        <button onClick={toggleTheme} title="Toggle Theme" style={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s' }}>
          {isDark ? <Sun size={18} color="var(--text-primary)" /> : <Moon size={18} color="var(--text-primary)" />}
        </button>
        
        {token ? (
          <button onClick={() => navigate('/dashboard')} className="btn btn-primary" style={{ padding: '0.5rem 1.5rem', borderRadius: '0.5rem', background: '#0f766e', border: 'none', color: 'white' }}>
            Dashboard
          </button>
        ) : (
          <button onClick={() => navigate('/login')} className="btn btn-primary" style={{ padding: '0.5rem 1.5rem', borderRadius: '0.5rem', background: '#0f766e', border: 'none', color: 'white' }}>
            Sign in
          </button>
        )}
      </div>
    </nav>
  );
}

export default PublicNavbar;
