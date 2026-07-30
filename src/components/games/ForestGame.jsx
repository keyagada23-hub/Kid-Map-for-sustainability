import React, { useState, useEffect } from 'react';
import { playPop, playSparkle, playWrong } from '../../utils/soundEffects';
import AnimalGuide from '../AnimalGuide';

const CONVEYOR_TRASH = [
  { id: 'banana', name: 'Banana Peel 🍌', type: 'compost', emoji: '🍌' },
  { id: 'can', name: 'Soda Can 🥫', type: 'recycle', emoji: '🥫' },
  { id: 'bottle', name: 'Plastic Bottle 🧴', type: 'recycle', emoji: '🧴' },
  { id: 'apple', name: 'Apple Core 🍎', type: 'compost', emoji: '🍎' },
  { id: 'wrap', name: 'Wrapper 🍬', type: 'trash', emoji: '🍬' },
  { id: 'carton', name: 'Cardboard Box 📦', type: 'recycle', emoji: '📦' },
  { id: 'cup', name: 'Plastic Cup 🥤', type: 'recycle', emoji: '🥤' },
  { id: 'bag', name: 'Plastic Bag 🛍️', type: 'recycle', emoji: '🛍️' },
  { id: 'fishbone', name: 'Fish Bone 🐟', type: 'compost', emoji: '🐟' },
  { id: 'foam', name: 'Styrofoam Box 📦', type: 'trash', emoji: '📦' }
];

export default function ForestGame({ userName, onComplete, onClose }) {
  const [step, setStep] = useState(1); // 1: Intro, 2: Sorting, 3: Done
  const [activeTrash, setActiveTrash] = useState(null);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('');

  // Conveyor Belt Game Loop: slide trash across
  useEffect(() => {
    if (step !== 2) return;

    let trashIdx = 0;
    const spawnTrash = () => {
      const template = CONVEYOR_TRASH[trashIdx % CONVEYOR_TRASH.length];
      setActiveTrash({
        ...template,
        uid: Date.now(),
        pos: 0 // starts at left side (0% to 100%)
      });
      trashIdx++;
      setFeedback('');
    };

    spawnTrash();

    const beltTimer = setInterval(() => {
      setActiveTrash(prev => {
        if (!prev) return null;
        if (prev.pos >= 90) {
          // Trash fell off conveyor belt
          playWrong();
          setFeedback(`⚠️ Oh no! The ${prev.name} fell off into the forest!`);
          return null;
        }
        return { ...prev, pos: prev.pos + 5 };
      });
    }, 250);

    const spawnTimer = setInterval(() => {
      spawnTrash();
    }, 6000); // spawn next trash item every 6s

    return () => {
      clearInterval(beltTimer);
      clearInterval(spawnTimer);
    };
  }, [step]);

  const handleBinSort = (binType) => {
    if (!activeTrash) return;

    if (activeTrash.type === binType) {
      playSparkle();
      setScore(s => {
        const nextVal = s + 1;
        if (nextVal >= 8) {
          setTimeout(() => {
            playSparkle();
            setStep(3);
          }, 600);
        }
        return nextVal;
      });
      if (binType === 'compost') {
        setFeedback(`🌟 Great! Composted organic waste.`);
      } else {
        setFeedback(`🌟 Correctly Recycled!`);
      }
    } else {
      playWrong();
      setFeedback(`❌ Wrong bin! ${activeTrash.name} belongs in the ${activeTrash.type} bin.`);
    }
    setActiveTrash(null);
  };

  const handleFinish = () => {
    playSparkle();
    onComplete(30); // Award 30 stars
  };

  return (
    <div className="game-container" style={{
      background: 'linear-gradient(to bottom, #a7f3d0, #059669)',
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
        <h2 style={{ fontSize: '0.85rem', color: '#fff', textShadow: '2px 2px 0 #000' }}>
          🌳 Forest Guardian
        </h2>
        <button className="bubble-btn" style={{ padding: '6px 14px', fontSize: '0.65rem' }} onClick={onClose}>
          Exit 🏃
        </button>
      </div>

      {/* STEP 1: Introduction */}
      {step === 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px', marginTop: '30px' }}>
          <AnimalGuide
            character="fox"
            text={`Greetings, Ranger ${userName}! Oliver the Fox here. Campers have left litter on the conveyor sorting line! We need to sort the rubbish into Compost, Recycling, and Landfill. Successfully sort 8 items to clean up the clearing!`}
            actionText="Start Sorting! ⚙️"
            onAction={() => { playPop(); setStep(2); }}
          />
          <div style={{ fontSize: '6rem', animation: 'retroFloat 4s steps(4) infinite' }}>🦊♻️🌳</div>
        </div>
      )}

      {/* STEP 2: Conveyor Belt sorting */}
      {step === 2 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '800px', gap: '15px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', fontWeight: 'bold', fontSize: '1.25rem', color: '#fff' }}>
            <span>Score: {score} / 8 Rubbish sorted</span>
            <span style={{ color: 'var(--color-energy-light)' }}>Goal: 8 successful sorts</span>
          </div>

          {/* Conveyor Belt display */}
          <div style={{
            position: 'relative',
            width: '100%',
            height: '200px',
            background: '#4b5563', // metal gray conveyor
            border: '6px solid #000',
            boxShadow: 'inset -4px -4px 0 #374151, inset 4px 4px 0 #9ca3af',
            overflow: 'hidden',
            margin: '10px 0'
          }}>
            {/* Belt lines */}
            <div style={{
              position: 'absolute',
              bottom: '15px',
              left: 0,
              width: '100%',
              height: '10px',
              background: '#1f2937',
              backgroundImage: 'repeating-linear-gradient(90deg, #111827, #111827 10px, #9ca3af 10px, #9ca3af 20px)'
            }} />

            {/* Spawn active trash */}
            {activeTrash ? (
              <div style={{
                position: 'absolute',
                left: `${activeTrash.pos}%`,
                top: '40px',
                fontSize: '3.5rem',
                transition: 'left 0.25s linear',
                filter: 'drop-shadow(0 4px 4px rgba(0,0,0,0.3))'
              }}>
                {activeTrash.emoji}
              </div>
            ) : (
              <div style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                color: '#fff',
                fontSize: '1.4rem'
              }}>
                [ Waiting for rubbish... ]
              </div>
            )}
          </div>

          {/* Action Bins */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '15px',
            width: '100%'
          }}>
            <button
              className="bubble-btn green"
              onClick={() => handleBinSort('compost')}
              disabled={!activeTrash}
              style={{ padding: '15px 0' }}
            >
              Compost 🍏
            </button>
            <button
              className="bubble-btn blue"
              onClick={() => handleBinSort('recycle')}
              disabled={!activeTrash}
              style={{ padding: '15px 0' }}
            >
              Recycling ♻️
            </button>
            <button
              className="bubble-btn"
              onClick={() => handleBinSort('trash')}
              disabled={!activeTrash}
              style={{ padding: '15px 0', background: '#9ca3af' }}
            >
              Landfill 🗑️
            </button>
          </div>

          <div style={{
            height: '40px',
            fontSize: '1.25rem',
            color: '#fff',
            fontWeight: 'bold',
            textAlign: 'center'
          }}>
            {feedback || 'Sort the trash items sliding across the conveyor belt!'}
          </div>
        </div>
      )}

      {/* STEP 3: Success Screen */}
      {step === 3 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px', marginTop: '30px', maxWidth: '550px' }}>
          <AnimalGuide
            character="fox"
            text={`Incredible sorting, Ranger ${userName}! The forest floor is completely clean. Composting organic scraps and recycling plastic keeps our woodland safe for wildlife. You earned your Tree Protector badge!`}
          />

          <div style={{
            background: 'white',
            border: '5px solid #000',
            boxShadow: '0 8px 0 rgba(0,0,0,0.25), inset -4px -4px 0 #9ca3af, inset 4px 4px 0 #fff',
            padding: '20px',
            textAlign: 'center'
          }}>
            <h3 style={{ fontSize: '0.8rem', color: 'var(--color-forest)', marginBottom: '8px' }}>🌲 Tree Protector Badge Unlocked!</h3>
            <p style={{ fontWeight: 'bold', color: 'var(--text-light)', marginBottom: '15px', fontSize: '1.25rem' }}>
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
