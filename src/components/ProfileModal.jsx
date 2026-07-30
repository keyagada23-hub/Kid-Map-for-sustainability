import React, { useState } from 'react';
import { playPop, playSparkle } from '../utils/soundEffects';

const avatars = [
  { emoji: '🦊', label: 'Fox' },
  { emoji: '🐧', label: 'Penguin' },
  { emoji: '🐼', label: 'Panda' },
  { emoji: '🦉', label: 'Owl' },
  { emoji: '🐷', label: 'Pig' },
  { emoji: '🐝', label: 'Bee' }
];

export default function ProfileModal({ currentName, currentAvatar, onSave, onClose }) {
  const [name, setName] = useState(currentName || 'Guest Ranger');
  const [selectedAvatar, setSelectedAvatar] = useState(currentAvatar || '🦊');

  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    playSparkle();
    onSave(name.trim(), selectedAvatar);
  };

  return (
    <div className="modal-overlay">
      <div 
        className="modal-content" 
        style={{ 
          maxWidth: '420px', 
          border: '6px solid #000', 
          boxShadow: '10px 10px 0 #000',
          padding: '25px',
          textAlign: 'center'
        }}
      >
        <button className="modal-close-btn" onClick={() => { playPop(); onClose(); }}>×</button>

        <h2 style={{ fontSize: '0.85rem', marginBottom: '15px', color: 'var(--color-village)' }}>
          👤 Ranger Sign In
        </h2>

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
          
          {/* Avatar Preview */}
          <div style={{
            fontSize: '3.5rem',
            width: '80px',
            height: '80px',
            background: 'var(--bg-app)',
            border: '4px solid #000',
            boxShadow: '4px 4px 0 #000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'retroFloat 3s steps(6) infinite'
          }}>
            {selectedAvatar}
          </div>

          {/* Username Input */}
          <div style={{ width: '100%', textAlign: 'left' }}>
            <label style={{ 
              fontFamily: 'var(--font-pixel-heading)', 
              fontSize: '0.55rem', 
              display: 'block', 
              marginBottom: '6px' 
            }}>
              Ranger Hero Name:
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={20}
              placeholder="e.g. Ranger Keya"
              style={{
                width: '100%',
                padding: '12px',
                fontFamily: 'var(--font-pixel-body)',
                fontSize: '1.4rem',
                border: '4px solid #000',
                outline: 'none',
                boxShadow: 'inset 3px 3px 0 rgba(0,0,0,0.1)'
              }}
              onFocus={playPop}
            />
          </div>

          {/* Avatar Picker */}
          <div style={{ width: '100%', textAlign: 'left' }}>
            <label style={{ 
              fontFamily: 'var(--font-pixel-heading)', 
              fontSize: '0.55rem', 
              display: 'block', 
              marginBottom: '10px' 
            }}>
              Pick your Mascot Avatar:
            </label>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(6, 1fr)', 
              gap: '6px' 
            }}>
              {avatars.map((av) => {
                const isSelected = selectedAvatar === av.emoji;
                return (
                  <button
                    key={av.emoji}
                    type="button"
                    onClick={() => { playPop(); setSelectedAvatar(av.emoji); }}
                    style={{
                      aspectRatio: '1',
                      fontSize: '1.8rem',
                      background: isSelected ? 'var(--color-star-light)' : 'white',
                      border: '3px solid #000',
                      cursor: 'pointer',
                      boxShadow: isSelected ? 'inset -2px -2px 0 #9ca3af' : '2px 2px 0 #000',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 0,
                      transform: isSelected ? 'translate(2px, 2px)' : 'none',
                    }}
                  >
                    {av.emoji}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Save Button */}
          <button
            type="submit"
            className="bubble-btn green"
            style={{ width: '100%', padding: '14px 0', fontSize: '0.8rem', marginTop: '10px' }}
          >
            START ADVENTURE 🚀
          </button>
        </form>
      </div>
    </div>
  );
}
