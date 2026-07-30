import React, { useState, useEffect } from 'react';
import { playPop, playTalkBeep } from '../utils/soundEffects';

const characterMap = {
  fox: { emoji: '🦊', name: 'Oliver the Fox', color: 'var(--color-farm-light)' },
  penguin: { emoji: '🐧', name: 'Penny the Penguin', color: 'var(--color-ocean-light)' },
  panda: { emoji: '🐼', name: 'Pipo the Panda', color: 'var(--color-village-light)' },
  bee: { emoji: '🐝', name: 'Buzzberry the Bee', color: 'var(--color-energy)' },
  pig: { emoji: '🐷', name: 'Barnaby the Pig', color: 'var(--color-farm)' },
  owl: { emoji: '🦉', name: 'Otis the Owl', color: 'var(--color-forest)' }
};

export default function AnimalGuide({ character = 'fox', text, actionText, onAction }) {
  const guide = characterMap[character] || characterMap.fox;
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  // Typewriter effect
  useEffect(() => {
    if (!text) return;
    
    setDisplayText('');
    setIsTyping(true);
    let index = 0;

    const timer = setInterval(() => {
      setDisplayText(prev => {
        const nextChar = text.charAt(index);
        index++;
        
        // Play soft blip sound on every alternate letter
        if (index % 2 === 0) {
          playTalkBeep();
        }

        if (index >= text.length) {
          clearInterval(timer);
          setIsTyping(false);
        }
        
        return prev + nextChar;
      });
    }, 25); // 25ms per character

    return () => clearInterval(timer);
  }, [text]);

  const handleSkip = () => {
    playPop();
    setDisplayText(text);
    setIsTyping(false);
  };

  return (
    <div className="speech-bubble-container anim-float">
      <div className="speech-avatar" style={{ borderColor: guide.color }}>
        {guide.emoji}
      </div>
      <div className="speech-bubble-tail"></div>
      <div className="speech-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="speech-speaker" style={{ color: guide.color }}>
            {guide.name}
          </span>
          {isTyping && (
            <button 
              onClick={handleSkip} 
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-light)',
                fontSize: '1rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                textDecoration: 'underline',
                fontFamily: 'inherit'
              }}
            >
              Skip ⏩
            </button>
          )}
        </div>
        <p className="speech-text">{displayText}</p>
        
        {!isTyping && actionText && onAction && (
          <button 
            className="bubble-btn green" 
            style={{ 
              marginTop: '12px', 
              padding: '6px 16px', 
              fontSize: '0.65rem',
              alignSelf: 'flex-start'
            }}
            onClick={onAction}
          >
            {actionText}
          </button>
        )}
      </div>
    </div>
  );
}
