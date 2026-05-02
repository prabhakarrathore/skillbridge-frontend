import React, { useState, useEffect } from 'react';
import api from '../api';
import { Star, Search as SearchIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

function Mentors() {
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMentors = async () => {
      try {
        const res = await api.get('/users/teachers');
        setMentors(res.data);
      } catch (err) {
        toast.error('Failed to load mentors');
      } finally {
        setLoading(false);
      }
    };
    fetchMentors();
  }, []);

  const filteredMentors = mentors.filter(mentor => 
    mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (mentor.skills && mentor.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())))
  );

  return (
    <div className="animate-fade-in" style={{ background: 'var(--bg-color)' }}>
      
      {/* HERO SECTION */}
      <section className="home-hero-container">
        <div className="home-hero-box" style={{ 
          background: '#0f3731', 
          borderRadius: '1rem',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          padding: '6rem 2rem'
        }}>
          {/* Geometric shapes */}
          <div style={{ position: 'absolute', top: 0, left: '4rem', width: '80px', height: '80px', background: '#b2d8c3', borderBottomLeftRadius: '80px', borderBottomRightRadius: '80px', borderTopRightRadius: '80px' }}></div>
          <div style={{ position: 'absolute', bottom: 0, right: '4rem', width: '120px', height: '60px', background: '#fde047', borderTopLeftRadius: '120px', borderTopRightRadius: '120px' }}></div>

          <p style={{ color: '#b2d8c3', letterSpacing: '0.2em', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '1rem' }}>TEACHERS</p>
          <h1 style={{ color: 'white', fontSize: '3rem', margin: '0 auto', fontWeight: 600 }}>
            Meet the teacher
          </h1>
        </div>
      </section>

      {/* MENTORS GRID SECTION */}
      <section className="home-section" style={{ background: '#eef6f6', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, right: '10%', width: '120px', height: '60px', background: '#0f3731', borderBottomLeftRadius: '120px', borderBottomRightRadius: '120px' }}></div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h2 style={{ fontSize: '2rem', margin: 0, display: 'flex', flexDirection: 'column' }}>
            Meet our professional 
            <span style={{ position: 'relative', display: 'inline-block', width: 'max-content' }}>
              mentors.
              <div style={{ position: 'absolute', bottom: '-2px', left: 0, width: '110%', height: '10px', borderBottom: '2px solid var(--primary-color)', borderRadius: '50%' }}></div>
            </span>
          </h2>
          
          <div style={{ display: 'flex', alignItems: 'center', background: 'white', border: '1px solid var(--border-color)', borderRadius: '0.5rem', padding: '0.25rem 1rem', width: '300px' }}>
            <SearchIcon size={18} color="var(--text-secondary)" />
            <input 
              type="text" 
              placeholder="Search mentors..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ border: 'none', outline: 'none', padding: '0.5rem', width: '100%' }}
            />
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>Loading mentors...</div>
        ) : (
          <>
            <div className="home-grid-4">
              {filteredMentors.map(mentor => (
                <div key={mentor._id} className="card" style={{ padding: 0, overflow: 'hidden', background: '#eef6f6', border: '1px solid var(--border-color)', cursor: 'pointer', transition: 'transform 0.2s' }} onClick={() => navigate(`/teacher/${mentor._id}`)}>
                  <div style={{ background: '#e2e8f0', display: 'flex', justifyContent: 'center', paddingTop: '1rem' }}>
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${mentor.name}&style=transparent`} alt={mentor.name} style={{ width: '100%', height: '180px', objectFit: 'contain' }} />
                  </div>
                  <div style={{ padding: '1.5rem', textAlign: 'left', background: 'var(--surface-color)' }}>
                    <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.1rem' }}>{mentor.name}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', margin: '0 0 1rem 0' }}>{mentor.skills?.[0] || 'UX/UI Designer'}</p>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: '1rem' }}>
                      {mentor.bio || "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris."}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
                      <strong>{mentor.rating || '4.8'}</strong> 
                      <Star size={14} color="#f59e0b" fill="#f59e0b" />
                      <span style={{ color: 'var(--text-secondary)' }}>(144k reviews)</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredMentors.length === 0 && (
              <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                No mentors found matching "{searchTerm}"
              </div>
            )}

            {/* Pagination Mock */}
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '3rem' }}>
              <button style={{ width: '36px', height: '36px', background: 'white', border: '1px solid var(--border-color)', borderRadius: '0.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-secondary)' }}>&lt;</button>
              <button style={{ width: '36px', height: '36px', background: 'white', border: '1px solid var(--border-color)', borderRadius: '0.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-secondary)' }}>&gt;</button>
            </div>
          </>
        )}
      </section>

      {/* NEWSLETTER */}
      <section className="home-section" style={{ textAlign: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', top: '2rem', right: '4rem', width: '80px', height: '40px', background: '#b2d8c3', borderBottomLeftRadius: '80px', borderBottomRightRadius: '80px', opacity: 0.5 }}></div>
        <div style={{ position: 'absolute', bottom: '2rem', left: '4rem', width: '80px', height: '40px', background: '#b2d8c3', borderBottomLeftRadius: '80px', borderBottomRightRadius: '80px', opacity: 0.5 }}></div>
        
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', position: 'relative', display: 'inline-block' }}>
          Subscribe <span style={{ position: 'relative', zIndex: 2 }}>Our Newsletter</span>
          <div style={{ position: 'absolute', top: '50%', left: '-10px', width: '120px', height: '40px', border: '2px solid #fde047', borderRadius: '50%', transform: 'translateY(-50%)', zIndex: 1 }}></div>
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Join now to receive personalized recommendations from the full Courses catalog.
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', maxWidth: '500px', margin: '0 auto' }}>
          <input type="email" placeholder="Enter your email" style={{ flex: 1, padding: '1rem 1.5rem', borderRadius: '0.5rem 0 0 0.5rem', border: '1px solid var(--border-color)', background: 'var(--surface-color)', color: 'var(--text-primary)', outline: 'none' }} />
          <button style={{ background: '#0f766e', color: 'white', border: 'none', padding: '0 2rem', borderRadius: '0 0.5rem 0.5rem 0', fontWeight: 600, cursor: 'pointer' }}>
            Subscribe
          </button>
        </div>
      </section>

    </div>
  );
}

export default Mentors;
