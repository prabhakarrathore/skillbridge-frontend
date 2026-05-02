import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { Star, Clock, Calendar as CalendarIcon, Video, Check, ChevronDown, MessageSquare } from 'lucide-react';
import toast from 'react-hot-toast';

function TeacherProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [teacher, setTeacher] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [latestTeachers, setLatestTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Tabs
  const [activeTab, setActiveTab] = useState('info');
  
  // Accordion state
  const [openSection, setOpenSection] = useState(0);

  // Booking Form State
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  
  // Review Form State
  const [rating, setRating] = useState('5');
  const [comment, setComment] = useState('');

  useEffect(() => {
    const fetchTeacher = async () => {
      try {
        const res = await api.get(`/users/${id}`);
        setTeacher(res.data);
        const revRes = await api.get(`/reviews/teacher/${id}`);
        setReviews(revRes.data);
        
        const allRes = await api.get('/users/teachers');
        setLatestTeachers(allRes.data.filter(t => t._id !== id).slice(0, 4));
      } catch (err) {
        toast.error('Failed to load teacher profile');
      } finally {
        setLoading(false);
      }
    };
    fetchTeacher();
  }, [id]);

  const handleBook = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('Please log in to book a session');
      navigate('/login');
      return;
    }

    try {
      await api.post('/bookings', {
        teacherId: id,
        date,
        time
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Session booked successfully!');
      navigate('/dashboard');
    } catch (err) {
      toast.error('Booking failed. Please try again.');
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('Please log in to leave a review');
      return;
    }
    try {
      const res = await api.post('/reviews', {
        teacherId: id,
        rating,
        comment
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Review posted!');
      setReviews([res.data, ...reviews]);
      setComment('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to post review');
    }
  };

  if (loading) return <div style={{ textAlign: 'center', marginTop: '4rem' }}>Loading profile...</div>;
  if (!teacher) return <div style={{ textAlign: 'center', marginTop: '4rem' }}>Teacher not found.</div>;

  const getYouTubeId = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };
  const videoId = getYouTubeId(teacher.youtubeVideoUrl);

  const mainSkill = teacher.skills?.[0] || '1-on-1 Mentorship Session';

  return (
    <div className="animate-fade-in" style={{ background: 'var(--bg-color)', paddingBottom: '4rem' }}>
      
      {/* HERO SECTION */}
      <section className="home-hero-container">
        <div className="home-hero-box" style={{ 
          background: '#0f3731', 
          borderRadius: '1rem',
          padding: '4rem 4rem',
          textAlign: 'left',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Geometric shapes */}
          <div style={{ position: 'absolute', top: 0, right: '4rem', width: '80px', height: '80px', background: '#b2d8c3', borderBottomLeftRadius: '80px', borderBottomRightRadius: '80px', borderTopRightRadius: '80px' }}></div>
          <div style={{ position: 'absolute', bottom: 0, right: '10rem', width: '120px', height: '60px', background: '#fde047', borderTopLeftRadius: '120px', borderTopRightRadius: '120px' }}></div>

          <h1 style={{ color: 'white', fontSize: '2.5rem', maxWidth: '700px', margin: '0 0 1rem 0', lineHeight: 1.4, fontWeight: 600 }}>
            Master {mainSkill} with {teacher.name}.
          </h1>
          <p style={{ color: '#b2d8c3', fontSize: '1.1rem', maxWidth: '600px', marginBottom: '2rem' }}>
            This platform's simplicity belies its powerful capabilities, offering a seamless and enjoyable educational experience.
          </p>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', color: 'white', fontSize: '0.9rem' }}>
            <span>60 Minutes live session</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {teacher.rating || '4.8'} <Star size={16} fill="#fde047" color="#fde047" /> ({reviews.length} reviews)
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '2rem' }}>
            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${teacher.name}`} alt="Instructor" style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'white' }} />
            <span style={{ color: 'white', fontSize: '0.9rem' }}>Instructor: <strong>{teacher.name}</strong></span>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT SPLIT */}
      <section className="profile-content">
        
        {/* LEFT COLUMN */}
        <div style={{ flex: '1 1 100%', minWidth: 0, maxWidth: '800px' }}>
          
          {/* Main Visual */}
          {videoId ? (
            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: '1rem', marginBottom: '2rem' }}>
              <iframe 
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                src={`https://www.youtube.com/embed/${videoId}`} 
                title="YouTube video" frameBorder="0" allowFullScreen>
              </iframe>
            </div>
          ) : (
            <div style={{ width: '100%', height: '400px', background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '1rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src={`https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80`} alt="Course" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          )}

          {/* TABS */}
          <div style={{ display: 'flex', gap: '2rem', borderBottom: '1px solid var(--border-color)', marginBottom: '2rem' }}>
            <button 
              onClick={() => setActiveTab('info')}
              style={{ background: 'none', border: 'none', padding: '1rem 0', fontSize: '1.1rem', fontWeight: 600, color: activeTab === 'info' ? 'var(--primary-color)' : 'var(--text-secondary)', borderBottom: activeTab === 'info' ? '3px solid var(--primary-color)' : '3px solid transparent', cursor: 'pointer' }}>
              Course Info
            </button>
            <button 
              onClick={() => setActiveTab('reviews')}
              style={{ background: 'none', border: 'none', padding: '1rem 0', fontSize: '1.1rem', fontWeight: 600, color: activeTab === 'reviews' ? 'var(--primary-color)' : 'var(--text-secondary)', borderBottom: activeTab === 'reviews' ? '3px solid var(--primary-color)' : '3px solid transparent', cursor: 'pointer' }}>
              Reviews ({reviews.length})
            </button>
          </div>

          {activeTab === 'info' ? (
            <div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Course Description</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '3rem' }}>
                {teacher.bio || "This is your path to a career in UX design. In this program, you'll learn in-demand skills that will have you job-ready in less than 6 months. No degree or experience required."}
              </p>

              <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Course Content</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {['Introduction & Fundamentals', 'Deep Dive & Practice', 'Advanced Concepts', 'Final Project Review'].map((section, idx) => (
                  <div key={idx} style={{ background: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: '0.5rem', overflow: 'hidden' }}>
                    <button 
                      onClick={() => setOpenSection(openSection === idx ? -1 : idx)}
                      style={{ width: '100%', padding: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--surface-color)', border: 'none', color: 'var(--text-primary)', fontWeight: 600, cursor: 'pointer' }}>
                      Section {idx + 1}: {section}
                      <ChevronDown size={20} style={{ transform: openSection === idx ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                    </button>
                    {openSection === idx && (
                      <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Video size={16} /> Live Mentorship</span>
                          <span>60 Min</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Check size={16} /> Practice File & Notes</span>
                          <span>Included</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <form onSubmit={handleReviewSubmit} style={{ marginBottom: '3rem', paddingBottom: '2rem', borderBottom: '1px solid var(--border-color)' }}>
                <h4 style={{ marginBottom: '1rem' }}>Leave a Review</h4>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div className="form-group" style={{ marginBottom: 0, width: '150px' }}>
                    <select className="form-control" value={rating} onChange={(e) => setRating(e.target.value)}>
                      <option value="5">⭐⭐⭐⭐⭐ 5</option>
                      <option value="4">⭐⭐⭐⭐ 4</option>
                      <option value="3">⭐⭐⭐ 3</option>
                      <option value="2">⭐⭐ 2</option>
                      <option value="1">⭐ 1</option>
                    </select>
                  </div>
                  <input 
                    type="text" 
                    className="form-control" 
                    style={{ flex: 1 }}
                    placeholder="Write your experience..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem' }}>Post</button>
                </div>
              </form>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {reviews.length === 0 ? (
                  <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>No reviews yet. Be the first!</p>
                ) : (
                  reviews.map(review => (
                    <div key={review._id} style={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', padding: '1.5rem', borderRadius: '0.5rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <strong style={{ fontSize: '1.1rem' }}>{review.learnerId?.name || 'Anonymous'}</strong>
                        <div style={{ display: 'flex', color: '#f59e0b', gap: '2px' }}>
                          {Array(review.rating).fill(0).map((_, i) => <Star key={i} size={14} fill="#f59e0b" />)}
                        </div>
                      </div>
                      <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{review.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

        </div>

        {/* RIGHT COLUMN (STICKY CARD) */}
        <div style={{ flex: '1 1 300px', minWidth: 0 }}>
          <div className="card" style={{ position: 'sticky', top: '100px', padding: '2rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Price ₹{teacher.price || 100}
            </h2>
            
            <form onSubmit={handleBook} style={{ marginBottom: '1.5rem' }}>
              <div className="form-group">
                <input 
                  type="date" 
                  className="form-control" 
                  required 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  style={{ marginBottom: '1rem' }}
                />
              </div>
              <div className="form-group">
                <select 
                  className="form-control" 
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                >
                  <option value="">-- Choose a time --</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:30">11:30 AM</option>
                  <option value="14:00">02:00 PM</option>
                  <option value="16:00">04:00 PM</option>
                  <option value="18:30">06:30 PM</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', background: '#0f766e', marginTop: '0.5rem' }}>
                Enroll Now
              </button>
            </form>
            
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
               <Check size={16} color="#10b981" /> No any hidden charge
            </p>

            {/* Checklists */}
            <h4 style={{ marginBottom: '1rem' }}>What You'll Learn</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}><Check size={16} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} /> Improve the design skill and understanding design theory.</li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}><Check size={16} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} /> Master 1-on-1 practical implementation.</li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}><Check size={16} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} /> Get real-time feedback on your work.</li>
            </ul>

            <h4 style={{ marginBottom: '1rem' }}>Material Includes</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><Check size={16} color="var(--primary-color)" /> 1 hour on-demand video call</li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><Check size={16} color="var(--primary-color)" /> Full lifetime access to notes</li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><Check size={16} color="var(--primary-color)" /> Access on mobile and TV</li>
            </ul>

            <h4 style={{ marginBottom: '1rem' }}>Tags</h4>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
              {(teacher.skills || ['Design', 'UX/UI', 'Tech']).map(skill => (
                <span key={skill} style={{ border: '1px solid var(--border-color)', padding: '0.2rem 0.75rem', borderRadius: '0.25rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {skill}
                </span>
              ))}
            </div>

            <h4 style={{ marginBottom: '0.5rem' }}>Audience</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>
              You'll also be enrolled in this Specialization.
            </p>
          </div>
        </div>

      </section>

      {/* LATEST COURSES (Similar mentors) */}
      <section className="home-section" style={{ marginTop: '2rem', padding: '4rem 4rem 0 4rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '3rem' }}>Our Latest Courses</h2>
        <div className="home-grid-4">
          {latestTeachers.map(t => (
            <div key={t._id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
               <img src={`https://images.unsplash.com/photo-1531403009284-440f080d1e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80`} alt="Course" style={{ width: '100%', height: '140px', objectFit: 'cover' }} />
               <div style={{ padding: '1.25rem' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                   <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${t.name}`} alt="avatar" style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--bg-color)' }} />
                   <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Instructor: <strong>{t.name}</strong></span>
                 </div>
                 <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '1.05rem', cursor: 'pointer' }} onClick={() => navigate(`/teacher/${t._id}`)}>{t.skills?.[0] || 'Mentorship Session'}</h4>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
                    <strong>{t.rating || '4.8'}</strong> 
                    <Star size={14} color="#f59e0b" fill="#f59e0b" />
                    <span style={{ color: 'var(--text-secondary)' }}>(144k reviews)</span>
                 </div>
               </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default TeacherProfile;
