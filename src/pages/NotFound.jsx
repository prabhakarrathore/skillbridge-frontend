import React from 'react';
import { useNavigate } from 'react-router-dom';

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in" style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '80vh', 
      textAlign: 'center',
      padding: '2rem'
    }}>
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <h1 style={{ 
          fontSize: '10rem', 
          margin: 0, 
          color: '#0f3731', 
          fontWeight: 800,
          lineHeight: 1
        }}>
          404
        </h1>
        {/* Geometric accents */}
        <div style={{ position: 'absolute', top: '-1rem', left: '-2rem', width: '60px', height: '60px', background: '#b2d8c3', borderBottomLeftRadius: '60px', borderBottomRightRadius: '60px', borderTopRightRadius: '60px', zIndex: -1 }}></div>
        <div style={{ position: 'absolute', bottom: '1rem', right: '-3rem', width: '80px', height: '40px', background: '#fde047', borderTopLeftRadius: '80px', borderTopRightRadius: '80px', zIndex: -1 }}></div>
      </div>
      
      <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', marginTop: '2rem', color: 'var(--text-primary)' }}>
        Page Not Found
      </h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '500px', marginBottom: '3rem', lineHeight: 1.6 }}>
        Oops! The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      
      <button 
        onClick={() => navigate('/')} 
        style={{ 
          background: '#0f766e', 
          color: 'white', 
          border: 'none', 
          padding: '1rem 2.5rem', 
          borderRadius: '0.5rem', 
          fontSize: '1.1rem', 
          fontWeight: 600, 
          cursor: 'pointer',
          boxShadow: '0 4px 6px -1px rgba(15, 118, 110, 0.2)'
        }}
      >
        Back to Home
      </button>
    </div>
  );
}

export default NotFound;
