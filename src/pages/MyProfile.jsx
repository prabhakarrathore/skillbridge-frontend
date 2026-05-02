import React, { useState, useEffect } from 'react';
import api from '../api';
import { User, Settings, Video, DollarSign, BookOpen } from 'lucide-react';
import toast from 'react-hot-toast';

function MyProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Form state
  const [bio, setBio] = useState('');
  const [skills, setSkills] = useState('');
  const [price, setPrice] = useState(0);
  const [youtubeVideoUrl, setYoutubeVideoUrl] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('token');
      try {
        const res = await api.get('/auth/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUser(res.data);
        setBio(res.data.bio || '');
        setSkills((res.data.skills || []).join(', '));
        setPrice(res.data.price || 0);
        setYoutubeVideoUrl(res.data.youtubeVideoUrl || '');
      } catch (err) {
        toast.error('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      const updatedUser = await api.put('/users/profile', {
        bio,
        skills: skills.split(',').map(s => s.trim()).filter(s => s),
        price: Number(price),
        youtubeVideoUrl
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUser(updatedUser.data);
      // Update local storage user info
      const lsUser = JSON.parse(localStorage.getItem('user'));
      localStorage.setItem('user', JSON.stringify({ ...lsUser, name: updatedUser.data.name }));
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error('Failed to update profile');
    }
  };

  if (loading) return <div style={{ textAlign: 'center', marginTop: '4rem' }}>Loading...</div>;
  if (!user) return <div style={{ textAlign: 'center', marginTop: '4rem' }}>Please login.</div>;

  const isTeacher = user.role === 'teacher';

  return (
    <div className="animate-fade-in" style={{ padding: '2rem 0', maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ background: 'rgba(99, 102, 241, 0.1)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
          <User size={40} color="#6366f1" />
        </div>
        <h2>{user.name}</h2>
        <span style={{ background: 'rgba(255,255,255,0.1)', padding: '0.2rem 0.8rem', borderRadius: '1rem', fontSize: '0.85rem' }}>
          {isTeacher ? 'Teacher Account' : 'Learner Account'}
        </span>
      </div>

      <div className="card">
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <Settings size={20} /> Edit Your Settings
        </h3>

        <form onSubmit={handleUpdate}>
          <div className="form-group">
            <label className="form-label">{isTeacher ? 'About Me / Bio' : 'My Learning Goals'}</label>
            <textarea 
              className="form-control" 
              rows="4"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder={isTeacher ? "Tell students about your experience..." : "What are you trying to achieve?"}
            ></textarea>
          </div>

          <div className="form-group">
            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BookOpen size={16} /> {isTeacher ? 'Skills You Teach' : 'Interests / Skills to Learn'}
            </label>
            <input 
              type="text" 
              className="form-control" 
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder="e.g., React, Python, Guitar (comma separated)"
            />
          </div>

          {isTeacher && (
            <>
              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <DollarSign size={16} /> Price per Session (₹)
                </label>
                <input 
                  type="number" 
                  className="form-control" 
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  min="0"
                />
              </div>

              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Video size={16} /> YouTube Intro Video URL
                </label>
                <input 
                  type="url" 
                  className="form-control" 
                  value={youtubeVideoUrl}
                  onChange={(e) => setYoutubeVideoUrl(e.target.value)}
                  placeholder="https://youtube.com/watch?v=..."
                />
              </div>
            </>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}

export default MyProfile;
