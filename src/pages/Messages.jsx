import React, { useState, useEffect, useRef } from 'react';
import api from '../api';
import { Send, User as UserIcon, Search, MoreVertical, Phone, Video } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

function Messages() {
  const [inboxUsers, setInboxUsers] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
  const token = localStorage.getItem('token');

  // Fetch inbox users
  useEffect(() => {
    const fetchInbox = async () => {
      try {
        const res = await api.get('/messages/inbox/users', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setInboxUsers(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    if (token) fetchInbox();
  }, [token]);

  // Search users when query changes
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const delayDebounce = setTimeout(async () => {
      try {
        const res = await api.get(`/users/search?q=${searchQuery}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setSearchResults(res.data);
      } catch (err) {
        console.error(err);
      }
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery, token]);

  // Fetch messages for selected user
  useEffect(() => {
    if (!selectedUser) return;
    const fetchMessages = async () => {
      try {
        const res = await api.get(`/messages/${selectedUser._id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMessages(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000); // Polling
    return () => clearInterval(interval);
  }, [selectedUser, token]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim() || !selectedUser) return;
    try {
      const res = await api.post('/messages', {
        receiverId: selectedUser._id,
        text
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages([...messages, res.data]);
      setText('');
      
      // Add to inbox if not present
      if (!inboxUsers.find(u => u._id === selectedUser._id)) {
        setInboxUsers([selectedUser, ...inboxUsers]);
      }
    } catch (err) {
      toast.error('Failed to send message');
    }
  };

  const startCall = async (type) => {
    if (!selectedUser) return;
    const roomId = `call_${selectedUser._id}_${currentUser.id}_${Date.now()}`;
    const messageText = `I'm starting a ${type} call. Join me here: /room/${roomId}`;
    
    try {
      const res = await api.post('/messages', {
        receiverId: selectedUser._id,
        text: messageText
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages([...messages, res.data]);
      navigate(`/room/${roomId}`);
    } catch (err) {
      toast.error('Failed to start call');
    }
  };

  const displayUsers = searchQuery.trim() ? searchResults : inboxUsers;

  const formatTime = (dateString) => {
    if (!dateString) return '';
    const d = new Date(dateString);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', gap: '0', height: 'calc(100vh - 100px)', background: 'var(--surface-color)', borderRadius: '1rem', border: '1px solid var(--border-color)', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
      
      {/* LEFT SIDEBAR: INBOX */}
      <div style={{ flex: '0 0 350px', borderRight: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', background: '#f8fafc' }}>
        
        {/* Sidebar Header */}
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', background: 'white' }}>
          <h2 style={{ margin: '0 0 1rem 0', fontSize: '1.5rem' }}>Messages</h2>
          <div style={{ display: 'flex', alignItems: 'center', background: '#f1f5f9', borderRadius: '2rem', padding: '0.5rem 1rem' }}>
            <Search size={18} color="#64748b" />
            <input 
              type="text" 
              placeholder="Search or start new chat" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ border: 'none', background: 'transparent', outline: 'none', paddingLeft: '0.5rem', width: '100%', fontSize: '0.9rem' }}
            />
          </div>
        </div>

        {/* User List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '0.5rem' }}>
          {searchQuery.trim() && searchResults.length === 0 && (
            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '2rem' }}>No users found.</p>
          )}
          
          {!searchQuery.trim() && inboxUsers.length === 0 && (
            <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--text-secondary)' }}>
              <p>No conversations yet.</p>
              <p style={{ fontSize: '0.85rem' }}>Search for a user to start chatting.</p>
            </div>
          )}

          {displayUsers.map(u => (
            <div 
              key={u._id}
              onClick={() => setSelectedUser(u)}
              style={{ 
                padding: '1rem', 
                borderRadius: '0.5rem', 
                background: selectedUser?._id === u._id ? '#e0f2fe' : 'transparent',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                transition: 'background 0.2s',
                marginBottom: '0.25rem'
              }}
              onMouseEnter={(e) => { if (selectedUser?._id !== u._id) e.currentTarget.style.background = '#f1f5f9' }}
              onMouseLeave={(e) => { if (selectedUser?._id !== u._id) e.currentTarget.style.background = 'transparent' }}
            >
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${u.name}`} alt={u.name} style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'white', border: '1px solid var(--border-color)' }} />
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <strong style={{ display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: 'var(--text-primary)' }}>{u.name}</strong>
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', textTransform: 'capitalize' }}>{u.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MAIN CHAT AREA */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'white' }}>
        {!selectedUser ? (
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1, alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', background: '#f8fafc' }}>
            <div style={{ background: '#e2e8f0', padding: '2rem', borderRadius: '50%', marginBottom: '1.5rem' }}>
              <Send size={48} color="#94a3b8" />
            </div>
            <h2 style={{ color: 'var(--text-primary)', margin: '0 0 0.5rem 0' }}>Your Messages</h2>
            <p>Select a user from the left to start chatting.</p>
          </div>
        ) : (
          <>
            {/* Chat Header */}
            <div style={{ padding: '1rem 2rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedUser.name}`} alt={selectedUser.name} style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#f1f5f9', border: '1px solid var(--border-color)' }} />
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{selectedUser.name}</h3>
                  <span style={{ fontSize: '0.8rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <span style={{ width: '8px', height: '8px', background: '#10b981', borderRadius: '50%', display: 'inline-block' }}></span> Online
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)' }}>
                <button onClick={() => startCall('voice')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit' }} title="Start Voice Call"><Phone size={20} /></button>
                <button onClick={() => startCall('video')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit' }} title="Start Video Call"><Video size={20} /></button>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit' }}><MoreVertical size={20} /></button>
              </div>
            </div>
            
            {/* Messages Scroll Area */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', background: '#f8fafc' }}>
              {messages.length === 0 ? (
                <div style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '2rem' }}>
                  <p>Say hello to {selectedUser.name}! 👋</p>
                </div>
              ) : (
                messages.map((m, i) => {
                  const isMe = m.senderId === currentUser.id;
                  return (
                    <div key={i} style={{ display: 'flex', justifyContent: isMe ? 'flex-end' : 'flex-start' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: isMe ? 'flex-end' : 'flex-start', maxWidth: '70%' }}>
                        <div style={{ 
                          background: isMe ? '#0f766e' : 'white',
                          color: isMe ? 'white' : 'var(--text-primary)',
                          padding: '0.75rem 1rem',
                          borderRadius: '1.2rem',
                          borderBottomRightRadius: isMe ? '0.25rem' : '1.2rem',
                          borderBottomLeftRadius: isMe ? '1.2rem' : '0.25rem',
                          boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                          border: isMe ? 'none' : '1px solid var(--border-color)',
                          fontSize: '0.95rem',
                          lineHeight: 1.5
                        }}>
                          {m.text.includes('/room/') ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                              <span>{m.text.split('/room/')[0]}</span>
                              <button onClick={() => navigate(`/room/${m.text.split('/room/')[1]}`)} style={{ background: isMe ? 'white' : '#0f766e', color: isMe ? '#0f766e' : 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: 600 }}>
                                Join Call
                              </button>
                            </div>
                          ) : (
                            m.text
                          )}
                        </div>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.25rem', padding: '0 0.5rem' }}>
                          {formatTime(m.createdAt)}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Footer */}
            <div style={{ padding: '1.5rem 2rem', background: 'white', borderTop: '1px solid var(--border-color)' }}>
              <form onSubmit={handleSend} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <input 
                  type="text" 
                  placeholder="Type a message..." 
                  style={{ 
                    flex: 1, 
                    padding: '1rem 1.5rem', 
                    borderRadius: '2rem', 
                    border: '1px solid var(--border-color)', 
                    background: '#f8fafc',
                    outline: 'none',
                    fontSize: '0.95rem'
                  }}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
                <button type="submit" style={{ 
                  background: '#0f766e', 
                  color: 'white', 
                  border: 'none', 
                  width: '50px', 
                  height: '50px', 
                  borderRadius: '50%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  cursor: 'pointer',
                  boxShadow: '0 4px 6px -1px rgba(15, 118, 110, 0.2)'
                }}>
                  <Send size={20} style={{ marginLeft: '-2px' }} />
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Messages;
