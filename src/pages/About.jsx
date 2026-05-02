import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star } from 'lucide-react';
import api from '../api';

function About() {
  const [topMentors, setTopMentors] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMentors = async () => {
      try {
        const res = await api.get('/users/teachers');
        const sorted = res.data.sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 4);
        setTopMentors(sorted);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMentors();
  }, []);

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

          <p style={{ color: '#b2d8c3', letterSpacing: '0.2em', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '1rem' }}>OUR VISION</p>
          <h1 style={{ color: 'white', fontSize: '2.5rem', maxWidth: '800px', margin: '0 auto 2rem auto', lineHeight: 1.4, fontWeight: 500 }}>
            We aspire to create a global landscape where individuals everywhere possess the ability to reshape their destinies through the empowerment of education.
          </h1>
          <button onClick={() => navigate('/search')} style={{ background: '#0f766e', color: 'white', border: 'none', padding: '0.75rem 2.5rem', borderRadius: '0.5rem', fontSize: '1rem', cursor: 'pointer', position: 'relative', zIndex: 10, fontWeight: 600 }}>
            Get Started
          </button>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="home-section" style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '4rem', color: 'var(--text-primary)', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
          How SkillBridge 
          <span style={{ position: 'relative', display: 'inline-block' }}>
            works
            <div style={{ position: 'absolute', top: '50%', left: '50%', width: '120px', height: '40px', border: '1px solid #0f3731', borderRadius: '50%', transform: 'translate(-50%, -50%)', zIndex: 1 }}></div>
          </span>
        </h2>
        
        <div className="home-grid-3">
          {/* Card 1 */}
          <div style={{ background: 'white', border: '1px solid var(--border-color)', padding: '2rem', borderRadius: '1rem', position: 'relative', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
            <div style={{ background: '#eef6f6', borderRadius: '1rem', marginBottom: '2rem', height: '160px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
               <img src="https://images.unsplash.com/photo-1542626991-cbc4e32524cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Create Profile" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} />
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Create your profile</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem' }}>
              Listen to instructors, ask medical questions or discuss books
            </p>
            <button onClick={() => navigate('/signup')} style={{ background: '#0f766e', color: 'white', border: 'none', padding: '0.5rem 1.5rem', borderRadius: '0.5rem', fontSize: '0.9rem', cursor: 'pointer' }}>
              Get started
            </button>
          </div>

          {/* Card 2 */}
          <div style={{ background: 'white', border: '1px solid var(--border-color)', padding: '2rem', borderRadius: '1rem', position: 'relative', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
            <div style={{ background: '#eef6f6', borderRadius: '1rem', marginBottom: '2rem', height: '160px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
               <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Search Courses" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} />
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Search Courses</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem' }}>
              20 min videos versus 1-on-1 virtual live collaboration rooms
            </p>
            <button onClick={() => navigate('/search')} style={{ background: '#0f766e', color: 'white', border: 'none', padding: '0.5rem 1.5rem', borderRadius: '0.5rem', fontSize: '0.9rem', cursor: 'pointer' }}>
              Get started
            </button>
          </div>

          {/* Card 3 */}
          <div style={{ background: 'white', border: '1px solid var(--border-color)', padding: '2rem', borderRadius: '1rem', position: 'relative', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
            <div style={{ background: '#eef6f6', borderRadius: '1rem', marginBottom: '2rem', height: '160px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
               <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Make a Connection" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} />
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Make a Connection</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem' }}>
              Meet directly with mentors, ask medical questions or discuss books
            </p>
            <button onClick={() => navigate('/search')} style={{ background: '#0f766e', color: 'white', border: 'none', padding: '0.5rem 1.5rem', borderRadius: '0.5rem', fontSize: '0.9rem', cursor: 'pointer' }}>
              Get started
            </button>
          </div>

        </div>
      </section>

      {/* MENTORS SECTION */}
      <section className="home-section" style={{ background: '#eef6f6', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, right: '10%', width: '120px', height: '60px', background: '#0f3731', borderBottomLeftRadius: '120px', borderBottomRightRadius: '120px' }}></div>
        
        <h2 style={{ fontSize: '2rem', marginBottom: '3rem', display: 'flex', flexDirection: 'column' }}>
          Meet our professional 
          <span style={{ position: 'relative', display: 'inline-block', width: 'max-content' }}>
            mentors.
            <div style={{ position: 'absolute', bottom: '-2px', left: 0, width: '110%', height: '10px', borderBottom: '2px solid var(--primary-color)', borderRadius: '50%' }}></div>
          </span>
        </h2>

        <div className="home-grid-4">
          {topMentors.map(mentor => (
            <div key={mentor._id} className="card" style={{ padding: 0, overflow: 'hidden', background: 'white' }}>
              <div style={{ background: '#e2e8f0', display: 'flex', justifyContent: 'center', paddingTop: '2rem' }}>
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${mentor.name}&style=transparent`} alt={mentor.name} style={{ width: '150px', height: '150px', objectFit: 'contain' }} />
              </div>
              <div style={{ padding: '1.5rem', textAlign: 'left' }}>
                <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.1rem' }}>{mentor.name}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', margin: '0 0 1rem 0' }}>{mentor.skills?.[0] || 'UX/UI Designer'}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
                  <strong>{mentor.rating || '4.8'}</strong> 
                  <Star size={14} color="#f59e0b" fill="#f59e0b" />
                  <span style={{ color: 'var(--text-secondary)' }}>(144k reviews)</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="home-section" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Testimonial</h2>
        <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: '3rem' }}>
          "Since implementing SkillBridge, our organization has witnessed a remarkable transformation in how we approach learning. The platform's simplicity belies its powerful capabilities, offering a seamless and enjoyable educational experience. The efficiency with which we can now manage courses, track progress, and foster collaboration among learners is truly impressive."
        </p>
        <div>
          <strong style={{ display: 'block', marginBottom: '0.5rem' }}>Theresa Webb</strong>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>HR Manager</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '-10px', marginTop: '1.5rem' }}>
          {[1,2,3,4].map(i => (
            <img key={i} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=user${i}`} alt="user" style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#0f172a', border: '2px solid var(--bg-color)', marginLeft: i > 1 ? '-10px' : '0' }} />
          ))}
        </div>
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
          <input type="email" placeholder="Enter your email" style={{ flex: 1, padding: '1rem 1.5rem', borderRadius: '0.5rem 0 0 0.5rem', border: '1px solid var(--border-color)', background: 'white', color: 'var(--text-primary)', outline: 'none' }} />
          <button style={{ background: '#0f766e', color: 'white', border: 'none', padding: '0 2rem', borderRadius: '0 0.5rem 0.5rem 0', fontWeight: 600, cursor: 'pointer' }}>
            Subscribe
          </button>
        </div>
      </section>

    </div>
  );
}

export default About;
