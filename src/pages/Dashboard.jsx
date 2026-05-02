import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { 
  Calendar, DollarSign, Clock, CheckCircle, Video, MessageSquare,
  Layout, FileText, PieChart, Folder, Mail, Settings, Bell, Search,
  Book, Monitor, TrendingUp, Edit2, ChevronLeft, ChevronRight
} from 'lucide-react';
import toast from 'react-hot-toast';
import './Dashboard.css';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboardData = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        const userRes = await api.get('/auth/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUser(userRes.data);

        const bookingsRes = await api.get('/bookings', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setBookings(bookingsRes.data);

        // Fetch teachers for the leaderboard
        const teachersRes = await api.get('/users/teachers');
        setTeachers(teachersRes.data.sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 3));
        
      } catch (err) {
        toast.error('Session expired. Please login again.');
        localStorage.removeItem('token');
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [navigate]);

  if (loading) return <div style={{ textAlign: 'center', marginTop: '4rem' }}>Loading dashboard...</div>;

  const isTeacher = user?.role === 'teacher';

  if (isTeacher) {
    return <TeacherDashboard user={user} bookings={bookings} navigate={navigate} />;
  }

  return <LearnerDashboard user={user} bookings={bookings} teachers={teachers} navigate={navigate} />;
}

// ----------------------------------------------------------------------
// DARK-THEMED LEARNER DASHBOARD (Matching the new Global Theme)
// ----------------------------------------------------------------------
function LearnerDashboard({ user, bookings, teachers, navigate }) {
  const [query, setQuery] = useState('');
  const activeBookings = bookings.filter(b => b.status !== 'cancelled');

  const handleSearch = (e) => {
    if (e.key === 'Enter' && query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const upcomingCount = activeBookings.filter(b => b.status === 'confirmed' || b.status === 'pending').length;
  const completedCount = bookings.filter(b => b.status === 'completed').length;
  const totalPoints = bookings.length * 15.5;

  // Generate GitHub style activity data (last 140 days)
  const today = new Date();
  const activityMap = {};
  
  bookings.forEach(b => {
    if(b.date) {
      try {
        const d = new Date(b.date).toISOString().split('T')[0];
        activityMap[d] = (activityMap[d] || 0) + 1;
      } catch (e) {}
    }
  });

  const weeks = [];
  for (let w = 0; w < 20; w++) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      const dayDate = new Date(today);
      dayDate.setDate(today.getDate() - ((19 - w) * 7) - (6 - d));
      const dateStr = dayDate.toISOString().split('T')[0];
      const count = activityMap[dateStr] || 0;
      week.push({ dateStr, count });
    }
    weeks.push(week);
  }

  const getActivityColor = (count) => {
    if (count === 0) return '#f1f5f9';
    if (count === 1) return '#a7f3d0';
    if (count === 2) return '#34d399';
    if (count === 3) return '#10b981';
    return '#0f3731'; // deep teal for high activity
  };

  return (
    <div className="learner-dashboard animate-fade-in">
      
      {/* MIDDLE CONTENT */}
      <div className="ld-main">
        
        {/* Header */}
        <div className="ld-header">
          <div>
            <h1>Hello {user.name} 👋</h1>
            <p>Let's learn something new today!</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div className="ld-search-bar">
              <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
              <input 
                type="text" 
                placeholder="Search from courses..." 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleSearch}
              />
            </div>
            <button className="ld-bell">
              <Bell size={20} color="var(--text-secondary)" />
            </button>
          </div>
        </div>

        {/* Cards Row */}
        <div className="ld-cards-grid">
          <div className="ld-course-card">
            <div className="ld-icon-circle"><Monitor size={20} color="#6366f1" /></div>
            <h3>Upcoming Sessions</h3>
            <div className="ld-course-stats">
              <span><Book size={14} /> {upcomingCount} Scheduled</span>
            </div>
          </div>

          <div className="ld-course-card">
            <div className="ld-icon-circle"><CheckCircle size={20} color="#f59e0b" /></div>
            <h3>Completed Sessions</h3>
            <div className="ld-course-stats">
              <span><FileText size={14} /> {completedCount} Finished</span>
            </div>
          </div>

          <div className="ld-course-card">
            <div className="ld-icon-circle"><TrendingUp size={20} color="#10b981" /></div>
            <h3>Total Learning Hours</h3>
            <div className="ld-course-stats">
              <span><Clock size={14} /> {bookings.length} Hours</span>
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="ld-charts-grid">
          {/* Hours Spent / Activity Graph */}
          <div style={{ gridColumn: 'span 2' }}>
            <h3 className="ld-section-title">Learning Activity</h3>
            <div className="ld-chart-card" style={{ padding: '2rem' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                 <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                   <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: '12px', height: '12px', background: '#10b981', borderRadius: '2px' }}></div> Active Days</span>
                 </div>
                 <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                   Last 140 days
                 </div>
               </div>
               
               <div style={{ display: 'flex', gap: '4px', overflowX: 'auto', paddingBottom: '1rem' }}>
                 {weeks.map((week, wIdx) => (
                   <div key={wIdx} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                     {week.map((day, dIdx) => (
                       <div 
                         key={dIdx} 
                         title={`${day.count} sessions on ${day.dateStr}`}
                         style={{ 
                           width: '14px', 
                           height: '14px', 
                           background: getActivityColor(day.count), 
                           borderRadius: '3px',
                           cursor: 'pointer',
                           transition: 'transform 0.1s',
                         }}
                         onMouseEnter={(e) => e.target.style.transform = 'scale(1.2)'}
                         onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                       ></div>
                     ))}
                   </div>
                 ))}
               </div>
               
               <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.75rem', marginTop: '0.5rem' }}>
                 <span>Less</span>
                 <div style={{ width: '12px', height: '12px', background: '#f1f5f9', borderRadius: '2px' }}></div>
                 <div style={{ width: '12px', height: '12px', background: '#a7f3d0', borderRadius: '2px' }}></div>
                 <div style={{ width: '12px', height: '12px', background: '#34d399', borderRadius: '2px' }}></div>
                 <div style={{ width: '12px', height: '12px', background: '#10b981', borderRadius: '2px' }}></div>
                 <div style={{ width: '12px', height: '12px', background: '#0f3731', borderRadius: '2px' }}></div>
                 <span>More</span>
               </div>
            </div>
          </div>

          {/* Performance Mock Gauge */}
          <div>
            <h3 className="ld-section-title">Performance</h3>
            <div className="ld-chart-card centered">
               <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '1rem', position: 'absolute', top: '1.5rem', left: '1.5rem', right: '1.5rem', width: 'auto' }}>
                 <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><div style={{ width: '8px', height: '8px', background: '#10b981', borderRadius: '2px' }}></div> Point Progress</span>
                 <span style={{ fontSize: '0.8rem', color: 'var(--text-primary)', background: 'var(--bg-color)', padding: '0.2rem 0.5rem', borderRadius: '0.25rem' }}>Monthly ▾</span>
               </div>
               <div style={{ position: 'relative', width: '120px', height: '60px', overflow: 'hidden', margin: '2rem 0 1rem 0' }}>
                 <div style={{ width: '120px', height: '120px', borderRadius: '50%', border: '12px solid var(--bg-color)', borderTopColor: '#10b981', borderRightColor: '#10b981', transform: 'rotate(-45deg)' }}></div>
                 <div style={{ position: 'absolute', bottom: '0', left: '50%', width: '4px', height: '40px', background: '#f59e0b', transformOrigin: 'bottom', transform: 'translateX(-50%) rotate(30deg)', borderRadius: '2px' }}></div>
                 <div style={{ position: 'absolute', bottom: '-4px', left: '50%', width: '12px', height: '12px', background: 'var(--surface-color)', border: '3px solid #f59e0b', borderRadius: '50%', transform: 'translateX(-50%)' }}></div>
               </div>
               <div style={{ textAlign: 'center' }}>
                 <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Your Point: <strong style={{ color: 'var(--text-primary)', fontSize: '1.2rem' }}>{totalPoints.toFixed(1)}</strong></p>
               </div>
            </div>
          </div>
        </div>

        {/* Leader Board */}
        <div>
          <h3 className="ld-section-title">Leader Board</h3>
          <div className="ld-leaderboard">
            <table className="ld-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Name</th>
                  <th>Course</th>
                  <th>Hour</th>
                  <th>Point</th>
                </tr>
              </thead>
              <tbody>
                {teachers.map((t, i) => (
                  <tr key={t._id}>
                    <td style={{ fontWeight: 600 }}>
                      {i + 1} <span style={{ color: i === 0 ? '#10b981' : '#ef4444', marginLeft: '0.5rem', fontSize: '0.7rem' }}>{i === 0 ? '▲' : '▼'}</span>
                    </td>
                    <td style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 500 }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--bg-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${t.name}`} alt="avatar" style={{ width: '100%', height: '100%', borderRadius: '50%' }} />
                      </div>
                      {t.name}
                    </td>
                    <td style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{t.skills?.[0] || 'Web Dev'}</td>
                    <td style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{250 - (i * 38)}</td>
                    <td style={{ color: '#10b981', fontWeight: 600, fontSize: '0.9rem' }}>{(13.450 - i * 3.1).toFixed(3)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* RIGHT SIDEBAR */}
      <div className="ld-rightbar">
        
        {/* Profile */}
        <div className="ld-profile-header">
          <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text-primary)' }}>Profile</h3>
          <button style={{ background: 'var(--bg-color)', border: '1px solid var(--border-color)', padding: '0.5rem', borderRadius: '0.5rem', cursor: 'pointer' }} onClick={() => navigate('/profile')}>
            <Edit2 size={16} color="var(--text-secondary)" />
          </button>
        </div>

        <div className="ld-profile-info">
          <div className="ld-profile-pic">
            <div className="ld-progress-ring"></div>
            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} alt="profile" />
          </div>
          <h3 style={{ margin: '0 0 0.25rem 0', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
            {user.name} <CheckCircle size={14} color="#10b981" />
          </h3>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem', textTransform: 'capitalize' }}>{user.skills?.[0] || user.role}</p>
        </div>

        {/* Calendar Mock */}
        <div className="ld-calendar">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <ChevronLeft size={16} color="var(--text-secondary)" />
            <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>December 2021</strong>
            <ChevronRight size={16} color="var(--text-secondary)" />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.75rem', marginBottom: '0.5rem' }}>
            <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 500 }}>
            <span>24</span>
            <span style={{ background: '#6366f1', color: '#fff', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>25</span>
            <span>26</span><span>27</span><span>28</span><span>29</span><span>30</span>
          </div>
        </div>

        {/* To Do List */}
        <div>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>To Do List</h3>
          <div className="ld-todo-list">
            {activeBookings.length > 0 ? activeBookings.slice(0,5).map(b => (
              <div key={b._id} className="ld-todo-item">
                <input type="checkbox" readOnly checked={b.status === 'completed'} />
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '0.9rem', color: 'var(--text-primary)', textDecoration: b.status === 'completed' ? 'line-through' : 'none' }}>Session with {b.teacherId?.name}</h4>
                  <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <span>{b.teacherId?.skills?.[0] || 'Learning'}</span> | <span style={{ color: '#f59e0b' }}>{b.date} at {b.time}</span>
                  </div>
                  {b.status === 'confirmed' && (
                    <button onClick={() => navigate(`/room/${b._id}`)} style={{ background: '#10b981', color: 'white', border: 'none', padding: '0.2rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.75rem', marginTop: '0.5rem', cursor: 'pointer' }}>
                      Join Call
                    </button>
                  )}
                </div>
              </div>
            )) : (
              <div style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                No active bookings found. Book a mentor to get started!
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// OLD DARK THEMED DASHBOARD (Kept for Teachers)
// ----------------------------------------------------------------------
function TeacherDashboard({ user, bookings, navigate }) {
  return (
    <div className="animate-fade-in" style={{ padding: '0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2>Welcome back, {user?.name}!</h2>
          <p>Here is your teaching overview.</p>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.5rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '0.5rem', borderRadius: '50%' }}>
            <DollarSign color="#10b981" />
          </div>
          <div>
            <p style={{ margin: 0, fontSize: '0.8rem' }}>Total Earnings</p>
            <h3 style={{ margin: 0 }}>₹{bookings.filter(b => b.paymentStatus === 'paid').length * (user.price || 100)}</h3>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Upcoming Sessions</h3>
        {bookings.length === 0 ? (
          <p style={{ textAlign: 'center', padding: '2rem 0' }}>No sessions booked yet.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
            {bookings.map(booking => (
              <div key={booking._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'var(--bg-color)', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '0.75rem', borderRadius: '0.5rem' }}>
                    <Calendar color="#6366f1" size={20} />
                  </div>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1.1rem' }}>
                      {booking.learnerId?.name}
                    </h4>
                    <div style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Calendar size={14}/> {booking.date}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={14}/> {booking.time}</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ 
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '1rem', 
                    fontSize: '0.8rem',
                    background: booking.status === 'confirmed' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                    color: booking.status === 'confirmed' ? '#10b981' : '#f59e0b'
                  }}>
                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                  </span>
                  {booking.paymentStatus === 'paid' && (
                    <span style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.85rem' }}>
                      <CheckCircle size={16} /> Paid
                    </span>
                  )}
                  <button onClick={() => navigate(`/messages`)} className="btn btn-secondary" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MessageSquare size={14} /> Message
                  </button>
                  <button onClick={() => navigate(`/room/${booking._id}`)} className="btn btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#6366f1' }}>
                    <Video size={14} /> Join Call
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Custom icon mock since lucide-react might not have 'Users' imported in the file properly
function UsersMock(props) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={props.size||24} height={props.size||24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
}

export default Dashboard;
