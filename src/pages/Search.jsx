import React, { useState, useEffect } from 'react';
import api from '../api';
import { Search as SearchIcon, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate, useLocation } from 'react-router-dom';

function Search() {
  const [teachers, setTeachers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const categories = ["All", "Project Manager", "UX/UI Design", "Digital Marketing", "Data Scientist", "Data Analyst", "Front-End Developer"];

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('q');
    if (q) {
      setSearchTerm(q);
    }
  }, [location.search]);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const res = await api.get('/users/teachers');
        setTeachers(res.data);
      } catch (err) {
        toast.error('Failed to load courses');
      } finally {
        setLoading(false);
      }
    };
    fetchTeachers();
  }, []);

  const filteredTeachers = teachers.filter(teacher => {
    const matchesSearch = teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (teacher.skills && teacher.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())));
    const matchesCategory = activeCategory === 'All' || (teacher.skills && teacher.skills.includes(activeCategory));
    return matchesSearch && matchesCategory;
  });

  // Top 4 mentors
  const topMentors = [...teachers].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 4);

  // Unsplash mock images for courses
  const courseImages = [
    "https://images.unsplash.com/photo-1531403009284-440f080d1e12?ixlib=rb-4.0.3&w=600&q=80",
    "https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-4.0.3&w=600&q=80",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&w=600&q=80",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&w=600&q=80"
  ];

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
          padding: '5rem 2rem'
        }}>
          {/* Geometric shapes */}
          <div style={{ position: 'absolute', top: 0, left: '4rem', width: '80px', height: '80px', background: '#b2d8c3', borderBottomLeftRadius: '80px', borderBottomRightRadius: '80px', borderTopRightRadius: '80px' }}></div>
          <div style={{ position: 'absolute', bottom: 0, right: '4rem', width: '120px', height: '60px', background: '#fde047', borderTopLeftRadius: '120px', borderTopRightRadius: '120px' }}></div>

          <p style={{ color: '#b2d8c3', letterSpacing: '0.1em', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '1rem' }}>SKILLBRIDGE</p>
          <h1 style={{ color: 'white', fontSize: '3rem', margin: '0 auto 1.5rem auto', fontWeight: 600 }}>
            Our Courses
          </h1>
          <p style={{ color: '#b2d8c3', fontSize: '1rem', maxWidth: '500px', margin: '0 auto 3rem auto' }}>
            This platform's simplicity belies its powerful capabilities, offering a seamless and enjoyable educational experience.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', maxWidth: '600px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
            <div style={{ display: 'flex', width: '100%', background: 'white', borderRadius: '0.5rem', overflow: 'hidden', padding: '0.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', padding: '0 1rem', color: 'var(--text-secondary)' }}>
                <SearchIcon size={20} />
              </div>
              <input 
                type="text" 
                placeholder="Search Courses" 
                style={{ flex: 1, border: 'none', outline: 'none', fontSize: '1rem', padding: '0.75rem 0' }}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div style={{ borderLeft: '1px solid #e2e8f0', padding: '0 1rem', display: 'flex', alignItems: 'center', color: 'var(--text-secondary)', cursor: 'pointer', fontWeight: 500 }}>
                Courses ▾
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COURSES SECTION */}
      <section className="home-section" style={{ position: 'relative', paddingTop: '2rem' }}>
        <div style={{ position: 'absolute', top: '2rem', right: '4rem', width: '80px', height: '80px', background: '#b2d8c3', borderBottomLeftRadius: '80px', borderTopLeftRadius: '80px', opacity: 0.5 }}></div>

        <h2 style={{ fontSize: '2rem', marginBottom: '2rem', maxWidth: '400px', lineHeight: 1.3 }}>
          Launch a new career in as little as 6 months
        </h2>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '2rem', borderBottom: '1px solid var(--border-color)', marginBottom: '3rem', overflowX: 'auto', whiteSpace: 'nowrap', paddingBottom: '0.5rem' }}>
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{ 
                background: 'none', border: 'none', fontSize: '1rem', fontWeight: 500, cursor: 'pointer', padding: '0.5rem 0',
                color: activeCategory === cat ? 'var(--primary-color)' : 'var(--text-secondary)',
                borderBottom: activeCategory === cat ? '2px solid var(--primary-color)' : '2px solid transparent',
                marginBottom: '-1px'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center' }}>Loading courses...</div>
        ) : (
          <div className="home-grid-4">
            {filteredTeachers.map((teacher, idx) => (
              <div key={teacher._id} className="card" style={{ padding: 0, overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.2s' }} onClick={() => navigate(`/teacher/${teacher._id}`)}>
                <img src={courseImages[idx % courseImages.length]} alt="Course" style={{ width: '100%', height: '160px', objectFit: 'cover' }} />
                <div style={{ padding: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${teacher.name}`} alt="avatar" style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--bg-color)' }} />
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Instructor: <strong>{teacher.name}</strong></span>
                  </div>
                  <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '1.05rem' }}>{teacher.skills?.[0] || '1-on-1 Mentorship'}</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: '1rem' }}>
                    {teacher.bio || "Learn in-demand skills and get real-time feedback."}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
                    <strong>{teacher.rating || '4.8'}</strong> 
                    <Star size={14} color="#f59e0b" fill="#f59e0b" />
                    <span style={{ color: 'var(--text-secondary)' }}>(144k reviews)</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* MENTORS SECTION */}
      <section className="home-section" style={{ background: '#eef6f6', position: 'relative', marginTop: '2rem' }}>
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

export default Search;
