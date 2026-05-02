import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Home from './pages/Home';
import About from './pages/About';
import Mentors from './pages/Mentors';
import NotFound from './pages/NotFound';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Search from './pages/Search';
import TeacherProfile from './pages/TeacherProfile';
import MyProfile from './pages/MyProfile';
import Messages from './pages/Messages';
import SessionRoom from './pages/SessionRoom';
import Sidebar from './components/Sidebar';
import PublicNavbar from './components/PublicNavbar';
import Footer from './components/Footer';
import './index.css';

function PublicLayout() {
  const location = useLocation();
  const showFooter = location.pathname === '/' || location.pathname === '/search' || location.pathname === '/about' || location.pathname === '/mentors';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100%', background: 'var(--bg-color)', overflowX: 'hidden' }}>
      <PublicNavbar />
      <div style={{ flex: 1 }}>
        <Outlet />
      </div>
      {showFooter && <Footer />}
    </div>
  );
}

function DashboardLayout() {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* PUBLIC ROUTES WITH NAVBAR */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/search" element={<Search />} />
          <Route path="/mentors" element={<Mentors />} />
          <Route path="/teacher/:id" element={<TeacherProfile />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* AUTH ROUTES (No Navbar/Footer) */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* DASHBOARD ROUTES */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<MyProfile />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/room/:bookingId" element={<SessionRoom />} />
        </Route>
      </Routes>
      <Toaster position="bottom-right" />
    </Router>
  );
}

export default App;
