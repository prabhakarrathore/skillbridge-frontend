import React from 'react';

function Footer() {
  return (
    <footer className="global-footer" style={{ background: '#0f172a', color: '#94a3b8', marginTop: 'auto', borderTop: '1px solid var(--border-color)' }}>
      <div className="footer-grid" style={{ marginBottom: '4rem' }}>
        <div>
          <h2 style={{ color: 'white', margin: '0 0 1rem 0', fontSize: '1.25rem' }}>SkillBridge.</h2>
          <p style={{ fontSize: '0.9rem', maxWidth: '300px', lineHeight: 1.6 }}>
            Join now to receive personalized recommendations from the full Courses catalog.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }}></div>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }}></div>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }}></div>
          </div>
        </div>
        
        <div>
          <h3 style={{ color: 'white', fontSize: '1rem', marginBottom: '1.5rem' }}>Company</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
            <li>About us</li>
            <li>Blog</li>
            <li>Contact us</li>
            <li>Pricing</li>
            <li>Testimonials</li>
          </ul>
        </div>

        <div>
          <h3 style={{ color: 'white', fontSize: '1rem', marginBottom: '1.5rem' }}>Support</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
            <li>Help center</li>
            <li>Terms of service</li>
            <li>Legal</li>
            <li>Privacy policy</li>
            <li>Status</li>
          </ul>
        </div>
      </div>
      
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem', fontSize: '0.8rem', textAlign: 'left' }}>
        Designed by SkillBridge, 2026. All rights reserved
      </div>
    </footer>
  );
}

export default Footer;
