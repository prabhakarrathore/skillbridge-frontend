import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, FileText, Share2, Star } from 'lucide-react';
import api from '../api';

function Home() {
  const [topTeachers, setTopTeachers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTopTeachers = async () => {
      try {
        const res = await api.get('/users/teachers');
        const sorted = res.data.sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 4);
        setTopTeachers(sorted);
      } catch (err) {
        console.error(err);
      }
    };
    fetchTopTeachers();
  }, []);

  return (
    <div style={{ background: 'var(--bg-color)', color: 'var(--text-primary)' }}>
      
      {/* HERO SECTION */}
      <section className="home-hero-container">
        <div className="home-hero-box" style={{ 
          background: '#0f3731', /* Dark teal from image */
          borderRadius: '1rem',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Geometric shapes */}
          <div style={{ position: 'absolute', top: 0, left: '2rem', width: '80px', height: '80px', background: '#b2d8c3', borderBottomLeftRadius: '80px', borderBottomRightRadius: '80px', borderTopRightRadius: '80px' }}></div>
          <div style={{ position: 'absolute', bottom: 0, right: '2rem', width: '120px', height: '60px', background: '#fde047', borderTopLeftRadius: '120px', borderTopRightRadius: '120px' }}></div>

          <p style={{ color: '#b2d8c3', letterSpacing: '0.2em', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '1rem' }}>Our Vision</p>
          <h1 style={{ color: 'white', fontSize: '2.5rem', maxWidth: '800px', margin: '0 auto 2rem auto', lineHeight: 1.4, fontWeight: 500 }}>
            We aspire to create a global landscape where individuals everywhere possess the ability to reshape their destinies through the empowerment of education.
          </h1>
          <button onClick={() => navigate('/search')} style={{ background: '#0f766e', color: 'white', border: 'none', padding: '0.75rem 2rem', borderRadius: '0.5rem', fontSize: '1rem', cursor: 'pointer', zIndex: 10, position: 'relative' }}>
            Get Started
          </button>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="home-section" style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '4rem', color: 'var(--text-primary)' }}>How SkillBridge <span style={{ padding: '0.2rem 1rem', border: '1px solid var(--border-color)', borderRadius: '2rem', fontStyle: 'italic', color: '#94a3b8' }}>works</span></h2>
        
        <div className="home-grid-3">
          
          <div style={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', padding: '2rem', borderRadius: '1rem', position: 'relative' }}>
            <div style={{ background: '#0f172a', padding: '2rem', borderRadius: '0.5rem', marginBottom: '2rem', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FileText size={40} color="#0f766e" />
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Create your profile</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Listen to instructors, ask medical questions or discuss books
            </p>
            <button onClick={() => navigate('/signup')} style={{ background: '#0f766e', color: 'white', border: 'none', padding: '0.5rem 1.5rem', borderRadius: '0.5rem', fontSize: '0.9rem', cursor: 'pointer' }}>
              Get started
            </button>
          </div>

          <div style={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', padding: '2rem', borderRadius: '1rem', position: 'relative' }}>
            <div style={{ background: '#0f172a', padding: '2rem', borderRadius: '0.5rem', marginBottom: '2rem', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Search size={40} color="#0f766e" />
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Search Courses</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              20 min videos versus 1-on-1 virtual live collaboration rooms
            </p>
            <button onClick={() => navigate('/search')} style={{ background: '#0f766e', color: 'white', border: 'none', padding: '0.5rem 1.5rem', borderRadius: '0.5rem', fontSize: '0.9rem', cursor: 'pointer' }}>
              Get started
            </button>
          </div>

          <div style={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', padding: '2rem', borderRadius: '1rem', position: 'relative' }}>
            <div style={{ background: '#0f172a', padding: '2rem', borderRadius: '0.5rem', marginBottom: '2rem', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Share2 size={40} color="#0f766e" />
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Make a Connection</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Meet directly with mentors, ask medical questions or discuss books
            </p>
            <button onClick={() => navigate('/search')} style={{ background: '#0f766e', color: 'white', border: 'none', padding: '0.5rem 1.5rem', borderRadius: '0.5rem', fontSize: '0.9rem', cursor: 'pointer' }}>
              Get started
            </button>
          </div>

        </div>
      </section>

      {/* MENTORS SECTION */}
      <section className="home-section" style={{ position: 'relative' }}>
        <div className="home-mentors-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2rem', margin: 0, position: 'relative' }}>
            Meet our professional <br/> <span style={{ position: 'relative', zIndex: 2 }}>mentors.</span>
            <div style={{ position: 'absolute', bottom: '-5px', left: '-10px', width: '120%', height: '30px', border: '2px solid var(--primary-color)', borderTop: 'none', borderRadius: '0 0 50% 50%', zIndex: 1 }}></div>
          </h2>
          <div className="mentor-deco" style={{ width: '80px', height: '40px', background: '#0f3731', borderTopLeftRadius: '80px', borderTopRightRadius: '80px', transform: 'rotate(-20deg)' }}></div>
        </div>

        <div className="home-grid-4">
          {topTeachers.map(teacher => (
            <div key={teacher._id} style={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '0.5rem', overflow: 'hidden' }}>
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${teacher.name}`} alt={teacher.name} style={{ width: '100%', height: '180px', objectFit: 'cover', background: '#0f172a' }} />
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.1rem' }}>{teacher.name}</h3>
                <p style={{ color: '#0f766e', fontSize: '0.8rem', margin: '0 0 1rem 0' }}>{teacher.skills?.[0] || 'Expert Mentor'}</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {teacher.bio || "Passionate about teaching and sharing knowledge with students worldwide."}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
                  <strong>4.8</strong> 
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
          <input type="email" placeholder="Enter your email" style={{ flex: 1, padding: '1rem 1.5rem', borderRadius: '0.5rem 0 0 0.5rem', border: '1px solid var(--border-color)', background: 'var(--surface-color)', color: 'white', outline: 'none' }} />
          <button style={{ background: '#0f766e', color: 'white', border: 'none', padding: '0 2rem', borderRadius: '0 0.5rem 0.5rem 0', fontWeight: 600, cursor: 'pointer' }}>
            Subscribe
          </button>
        </div>
      </section>

    </div>
  );
}

export default Home;
