import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function SessionRoom() {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const domain = 'meet.jit.si';
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    if (!user.name) {
      navigate('/login');
      return;
    }

    const options = {
      roomName: `SkillBridge-Session-${bookingId}`,
      width: '100%',
      height: 700,
      parentNode: document.querySelector('#jitsi-container'),
      userInfo: {
        displayName: user.name
      },
      configOverwrite: {
        startWithAudioMuted: false,
        startWithVideoMuted: false,
        prejoinPageEnabled: false
      },
      interfaceConfigOverwrite: {
        SHOW_JITSI_WATERMARK: false
      }
    };

    // Load Jitsi External API Script dynamically
    const script = document.createElement('script');
    script.src = 'https://meet.jit.si/external_api.js';
    script.async = true;
    script.onload = () => {
      new window.JitsiMeetExternalAPI(domain, options);
    };
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
      const container = document.querySelector('#jitsi-container');
      if (container) container.innerHTML = '';
    };
  }, [bookingId, navigate]);

  return (
    <div className="animate-fade-in" style={{ padding: '1rem 0' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <span style={{ color: '#10b981' }}>●</span> Live Session Room
      </h2>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div id="jitsi-container" style={{ width: '100%', height: '700px', background: '#000' }}></div>
      </div>
    </div>
  );
}

export default SessionRoom;
