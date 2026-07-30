import React from 'react';
import { playPop } from '../utils/soundEffects';

export default function Navbar({ 
  currentPage, 
  userName, 
  userAvatar, 
  onNavigate, 
  onOpenSignIn 
}) {
  const isLinkActive = (pageName) => currentPage === pageName;

  return (
    <nav style={{
      width: '100%',
      background: '#ffffff',
      borderBottom: '6px solid #000000',
      padding: '10px 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 500,
      userSelect: 'none'
    }}>
      {/* Title / Logo */}
      <div 
        onClick={() => { playPop(); onNavigate('landing'); }}
        style={{
          fontFamily: 'var(--font-pixel-heading)',
          fontSize: '0.8rem',
          color: '#000000',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '6px'
        }}
      >
        EcoQuest 🌍
      </div>

      {/* Nav Links */}
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <button
          className={`bubble-btn ${isLinkActive('landing') ? 'green' : ''}`}
          style={{ padding: '6px 12px', fontSize: '0.65rem', boxShadow: isLinkActive('landing') ? 'none' : '3px 3px 0 #000', transform: isLinkActive('landing') ? 'translate(3px, 3px)' : 'none' }}
          onClick={() => { playPop(); onNavigate('landing'); }}
        >
          Home
        </button>
        <button
          className={`bubble-btn ${isLinkActive('map') ? 'green' : ''}`}
          style={{ padding: '6px 12px', fontSize: '0.65rem', boxShadow: isLinkActive('map') ? 'none' : '3px 3px 0 #000', transform: isLinkActive('map') ? 'translate(3px, 3px)' : 'none' }}
          onClick={() => { playPop(); onNavigate('map'); }}
        >
          Map
        </button>
        <button
          className={`bubble-btn ${isLinkActive('fun_facts') ? 'green' : ''}`}
          style={{ padding: '6px 12px', fontSize: '0.65rem', boxShadow: isLinkActive('fun_facts') ? 'none' : '3px 3px 0 #000', transform: isLinkActive('fun_facts') ? 'translate(3px, 3px)' : 'none' }}
          onClick={() => { playPop(); onNavigate('fun_facts'); }}
        >
          Facts 📚
        </button>
      </div>

      {/* Username / Sign In Badge (Codédex style tag) */}
      <div 
        onClick={() => { playPop(); onOpenSignIn(); }}
        style={{
          background: 'var(--color-star-light)',
          border: '3px solid #000',
          boxShadow: '3px 3px 0 #000',
          padding: '4px 10px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer',
          fontFamily: 'var(--font-pixel-heading)',
          fontSize: '0.55rem',
          fontWeight: 'bold',
          transition: 'transform 0.1s steps(2)',
          userSelect: 'none'
        }}
        className="hover-grow"
      >
        <span>{userAvatar}</span>
        <span style={{ textTransform: 'uppercase' }}>
          {userName && userName.length > 10 ? `${userName.substring(0, 8)}...` : userName || 'SIGN IN'}
        </span>
      </div>
    </nav>
  );
}
