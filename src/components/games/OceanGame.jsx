import React, { useState, useEffect, useRef } from 'react';
import { playPop, playSparkle, playWrong } from '../../utils/soundEffects';
import AnimalGuide from '../AnimalGuide';
import { PixelHeartIcon } from '../PixelIcons';

const TRASH_EMOJIS = ['🧴', '🛍️', '🥤', '🎈', '🥫'];
const ANIMAL_EMOJIS = ['🐠', '🐡', '🐢', '🐬'];

export default function OceanGame({ userName, onComplete, onClose }) {
  const [step, setStep] = useState(1); // 1: Intro, 2: Playing, 3: Game Over, 4: Done
  const [basketLane, setBasketLane] = useState(1); // 0: Left, 1: Center, 2: Right
  const [trashCaught, setTrashCaught] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [fallingItems, setFallingItems] = useState([]);
  const [feedback, setFeedback] = useState('');
  const gameLoopRef = useRef(null);
  const spawnTimerRef = useRef(null);
  const itemIdRef = useRef(0);

  // Spawn and fall loop
  useEffect(() => {
    if (step !== 2) {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
      if (spawnTimerRef.current) clearInterval(spawnTimerRef.current);
      return;
    }

    // Spawn falling item every 1.4 seconds
    spawnTimerRef.current = setInterval(() => {
      const isTrash = Math.random() < 0.65;
      const emojiList = isTrash ? TRASH_EMOJIS : ANIMAL_EMOJIS;
      const emoji = emojiList[Math.floor(Math.random() * emojiList.length)];
      const lane = Math.floor(Math.random() * 3); // 0, 1, or 2

      const newItem = {
        id: itemIdRef.current++,
        emoji,
        lane,
        y: -10, // top of the board
        isTrash
      };
      setFallingItems(prev => [...prev, newItem]);
    }, 1300);

    // Update coordinates loop (items fall down)
    gameLoopRef.current = setInterval(() => {
      setFallingItems(prev => {
        const updated = [];
        for (let item of prev) {
          const nextY = item.y + 6;
          // Collision Check when item reaches bucket level (y ~ 80% to 90%)
          if (nextY >= 80 && nextY <= 90 && item.lane === basketLane) {
            if (item.isTrash) {
              playSparkle();
              setTrashCaught(tc => {
                const nextVal = tc + 1;
                if (nextVal >= 10) {
                  setTimeout(() => setStep(4), 100);
                }
                return nextVal;
              });
              setFeedback('🧹 Caught plastic! +1');
            } else {
              playWrong();
              setHearts(h => {
                const nextVal = h - 1;
                if (nextVal <= 0) {
                  setTimeout(() => setStep(3), 100);
                }
                return nextVal;
              });
              setFeedback(`❌ Oh no! You trapped a ${item.emoji}!`);
            }
            continue; // remove from screen
          }

          if (nextY < 100) {
            updated.push({ ...item, y: nextY });
          } else {
            if (item.isTrash) {
              setFeedback('💨 Trash slipped past...');
            }
          }
        }
        return updated;
      });
    }, 100);

    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
      if (spawnTimerRef.current) clearInterval(spawnTimerRef.current);
    };
  }, [step, basketLane]);

  const handleRestart = () => {
    playPop();
    setTrashCaught(0);
    setHearts(3);
    setFallingItems([]);
    setFeedback('');
    setStep(2);
  };

  const handleFinish = () => {
    playSparkle();
    onComplete(30);
  };

  return (
    <div className="game-container" style={{
      background: 'linear-gradient(to bottom, #7dd3fc, #1e3a8a)',
      padding: '20px',
      border: '8px solid #000'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        maxWidth: '850px',
        marginBottom: '20px',
        zIndex: 10
      }}>
        <h2 style={{ fontSize: '0.85rem', color: 'white', textShadow: '2px 2px 0 #000' }}>
          🌊 Ocean Cleaning
        </h2>
        <button className="bubble-btn" style={{ padding: '6px 14px', fontSize: '0.65rem' }} onClick={onClose}>
          Exit 🏃
        </button>
      </div>

      {/* STEP 1: Intro */}
      {step === 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px', marginTop: '30px' }}>
          <AnimalGuide
            character="penguin"
            text={`Hello, Ranger ${userName}! Penny the Penguin here. The cargo ships dropped plastic debris, which is falling down into our reef! Move your Recycling Basket left and right across the three water lanes to catch the plastic trash. Please avoid our fish and turtle friends... trapping them will hurt them!`}
            actionText="Start Catching! 🧺"
            onAction={() => { playPop(); setStep(2); }}
          />
          <div style={{ fontSize: '6rem', animation: 'retroFloat 4s steps(4) infinite' }}>🐧🐢🧴</div>
        </div>
      )}

      {/* STEP 2: Main Playing Game */}
      {step === 2 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '750px', gap: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', fontWeight: 'bold', fontSize: '1.25rem', color: '#fff' }}>
            <span>Cleaned: {trashCaught} / 10</span>
            <span style={{ display: 'flex', gap: '6px' }}>
              {[0, 1, 2].map(idx => (
                <div key={idx} style={{ opacity: hearts > idx ? 1 : 0.25, filter: hearts > idx ? 'none' : 'grayscale(100%)', display: 'inline-flex' }}>
                  <PixelHeartIcon size={24} />
                </div>
              ))}
            </span>
          </div>

          {/* Falling board */}
          <div style={{
            position: 'relative',
            width: '100%',
            height: '380px',
            background: 'linear-gradient(to bottom, #0284c7, #1e3a8a)',
            border: '6px solid #000',
            boxShadow: 'inset -4px -4px 0 #1d4ed8, inset 4px 4px 0 #60a5fa',
            overflow: 'hidden'
          }}>
            <div style={{ position: 'absolute', top: 0, left: '33.33%', bottom: 0, width: '4px', borderLeft: '4px dashed rgba(255,255,255,0.15)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', top: 0, left: '66.66%', bottom: 0, width: '4px', borderLeft: '4px dashed rgba(255,255,255,0.15)', pointerEvents: 'none' }} />

            {/* Falling items */}
            {fallingItems.map(item => (
              <div
                key={item.id}
                style={{
                  position: 'absolute',
                  left: `${item.lane * 33.33 + 16.66}%`,
                  top: `${item.y}%`,
                  transform: 'translate(-50%, -50%)',
                  fontSize: '3rem',
                  pointerEvents: 'none',
                  transition: 'top 0.1s linear'
                }}
              >
                {item.emoji}
              </div>
            ))}

            {/* Player's Recycling Basket */}
            <div style={{
              position: 'absolute',
              left: `${basketLane * 33.33 + 16.66}%`,
              bottom: '10px',
              transform: 'translateX(-50%)',
              fontSize: '4rem',
              transition: 'left 0.15s steps(3)',
              zIndex: 10
            }}>
              🧺
            </div>
          </div>

          {/* Touch Controls (Lane buttons) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '10px',
            width: '100%',
            marginTop: '10px'
          }}>
            <button
              className="bubble-btn blue"
              style={{ padding: '12px 0', fontSize: '0.75rem' }}
              onClick={() => { playPop(); setBasketLane(0); }}
            >
              ◀️ LEFT LANE
            </button>
            <button
              className="bubble-btn blue"
              style={{ padding: '12px 0', fontSize: '0.75rem' }}
              onClick={() => { playPop(); setBasketLane(1); }}
            >
              ▼ CENTER
            </button>
            <button
              className="bubble-btn blue"
              style={{ padding: '12px 0', fontSize: '0.75rem' }}
              onClick={() => { playPop(); setBasketLane(2); }}
            >
              RIGHT LANE ▶️
            </button>
          </div>

          {/* Feedback */}
          <div style={{
            height: '35px',
            fontSize: '1.2rem',
            color: '#fff',
            fontWeight: 'bold',
            textAlign: 'center',
            marginTop: '5px'
          }}>
            {feedback || 'Catch falling trash! Use the lanes.'}
          </div>
        </div>
      )}

      {/* STEP 3: Game Over */}
      {step === 3 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', marginTop: '40px', maxWidth: '500px' }}>
          <div style={{ fontSize: '5rem' }}>💀</div>
          <h2 style={{ color: '#fff', fontSize: '1rem' }}>Game Over!</h2>
          <p style={{ color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: '1.25rem', lineHeight: '1.3' }}>
            All hearts lost! You caught too many fish by accident. Let's try again and stay focused!
          </p>
          <button className="bubble-btn yellow" onClick={handleRestart} style={{ padding: '12px 30px' }}>
            Retry Mission 🔄
          </button>
        </div>
      )}

      {/* STEP 4: Success Screen */}
      {step === 4 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px', marginTop: '30px', maxWidth: '550px' }}>
          <AnimalGuide
            character="penguin"
            text="Spectacular catching! The sea friends are swimming happily in clear water. Plastic can take hundreds of years to decompose, but recycling keep it out of the marine food chain. You earned your Ocean Hero badge!"
          />

          <div style={{
            background: 'white',
            border: '5px solid #000',
            boxShadow: '0 8px 0 rgba(0,0,0,0.25), inset -4px -4px 0 #9ca3af, inset 4px 4px 0 #fff',
            padding: '20px',
            textAlign: 'center'
          }}>
            <h3 style={{ fontSize: '0.8rem', color: 'var(--color-ocean)', marginBottom: '8px' }}>🌊 Ocean Hero Unlocked!</h3>
            <p style={{ fontWeight: 'bold', color: 'var(--text-light)', marginBottom: '15px', fontSize: '1.2rem' }}>
              You earned +30 Eco Stars!
            </p>
            <button className="bubble-btn green" onClick={handleFinish} style={{ padding: '12px 40px' }}>
              CLAIM REWARD 🌟
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
