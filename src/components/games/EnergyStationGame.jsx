import React, { useState } from 'react';
import { playPop, playSparkle } from '../../utils/soundEffects';
import AnimalGuide from '../AnimalGuide';

// Initial puzzle grid tiles
// 6 rotating wire pieces (3x2 grid)
// row 0: left, center, right
// row 1: left, center, right
const initialTiles = [
  { id: 0, type: 'corner', angle: 90, target: 180, char: '┏' },  // connects top solar generator to bottom/right
  { id: 1, type: 'straight', angle: 0, target: 90, char: '━' }, // connects center line
  { id: 2, type: 'corner', angle: 270, target: 270, char: '┓' }, // connects top wind generator to bottom/left
  { id: 3, type: 'straight', angle: 90, target: 0, char: '┃' },  // connects to house 1
  { id: 4, type: 'corner', angle: 180, target: 0, char: '┗' },   // connects to house 2
  { id: 5, type: 'straight', angle: 90, target: 0, char: '┃' }   // connects to house 3
];

export default function EnergyStationGame({ userName, onComplete, onClose }) {
  const [step, setStep] = useState(1); // 1: Intro, 2: Puzzle, 3: Complete
  const [tiles, setTiles] = useState(initialTiles);

  const handleTileClick = (id) => {
    playPop();
    setTiles(prev => prev.map(t => {
      if (t.id !== id) return t;
      const nextAngle = (t.angle + 90) % 360;
      return { ...t, angle: nextAngle };
    }));
  };

  // Check if a tile is oriented correctly
  const isTileAligned = (tile) => {
    return tile.angle === tile.target;
  };

  const isGridPowered = tiles.every(isTileAligned);

  const handleFinish = () => {
    playSparkle();
    onComplete(30);
  };

  return (
    <div className="game-container" style={{
      background: 'linear-gradient(to bottom, #fef08a, #ca8a04)',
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
        <h2 style={{ fontSize: '0.85rem', color: 'var(--text-dark)', textShadow: '2px 2px 0 rgba(255,255,255,0.4)' }}>
          ☀️ Solar Grid Router
        </h2>
        <button className="bubble-btn" style={{ padding: '6px 14px', fontSize: '0.65rem' }} onClick={onClose}>
          Exit 🏃
        </button>
      </div>

      {/* STEP 1: Intro */}
      {step === 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px', marginTop: '30px' }}>
          <AnimalGuide
            character="owl"
            text={`Greetings, Ranger ${userName}! Otis the Owl here. Our energy station generators are active, but the copper wiring grid is completely scrambled. Click the wire nodes in the center grid to rotate them. You must align the circuits so clean power flows from the Solar Panel and Wind Turbine to all houses below!`}
            actionText="Solve Router! ⚡"
            onAction={() => { playPop(); setStep(2); }}
          />
          <div style={{ fontSize: '6rem', animation: 'retroFloat 4s steps(4) infinite' }}>🦉⚡🏠</div>
        </div>
      )}

      {/* STEP 2: The Grid Puzzle */}
      {step === 2 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '750px', gap: '15px' }}>
          <AnimalGuide
            character="owl"
            text="Tap any wire segment in the center grid to rotate it 90 degrees. Aligned segments glow green when they carry electricity. Power up the full circuit!"
          />

          {/* Puzzle board */}
          <div style={{
            position: 'relative',
            width: '100%',
            maxWidth: '480px',
            background: '#1f2937', // dark chassis
            border: '6px solid #000',
            boxShadow: '0 8px 0 rgba(0,0,0,0.3), inset -4px -4px 0 #111827, inset 4px 4px 0 #4b5563',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            marginTop: '10px'
          }}>
            {/* Input Generators Row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 40px', fontWeight: 'bold' }}>
              <div style={{
                textAlign: 'center',
                color: '#fff',
                fontSize: '1.2rem',
                border: '3px solid #000',
                background: '#374151',
                padding: '6px 12px'
              }}>
                ☀️ SOLAR OUT
              </div>
              <div style={{
                textAlign: 'center',
                color: '#fff',
                fontSize: '1.2rem',
                border: '3px solid #000',
                background: '#374151',
                padding: '6px 12px'
              }}>
                🌀 WIND OUT
              </div>
            </div>

            {/* Connecting Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '15px',
              background: '#111827',
              padding: '15px',
              border: '4px solid #000'
            }}>
              {tiles.map(tile => {
                const aligned = isTileAligned(tile);
                return (
                  <button
                    key={tile.id}
                    onClick={() => handleTileClick(tile.id)}
                    style={{
                      aspectRatio: '1',
                      background: '#1f2937',
                      border: '4px solid #000',
                      boxShadow: aligned 
                        ? '0 0 10px #4ade80, inset -2px -2px 0 #111827' 
                        : 'inset -2px -2px 0 #111827, inset 2px 2px 0 #4b5563',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '3.5rem',
                      color: aligned ? '#4ade80' : '#4b5563',
                      transform: `rotate(${tile.angle}deg)`,
                      transition: 'transform 0.15s ease, color 0.15s'
                    }}
                  >
                    {tile.type === 'corner' ? '┗' : '┃'}
                  </button>
                );
              })}
            </div>

            {/* Output Houses Row */}
            <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
              <div style={{
                fontSize: '2.5rem',
                filter: isGridPowered ? 'drop-shadow(0 0 8px #facc15)' : 'brightness(0.5)',
                transition: 'all 0.5s'
              }}>
                🏠
                <span style={{ fontSize: '0.65rem', display: 'block', color: '#fff', textAlign: 'center' }}>H-1</span>
              </div>
              <div style={{
                fontSize: '2.5rem',
                filter: isGridPowered ? 'drop-shadow(0 0 8px #facc15)' : 'brightness(0.5)',
                transition: 'all 0.5s'
              }}>
                🏠
                <span style={{ fontSize: '0.65rem', display: 'block', color: '#fff', textAlign: 'center' }}>H-2</span>
              </div>
              <div style={{
                fontSize: '2.5rem',
                filter: isGridPowered ? 'drop-shadow(0 0 8px #facc15)' : 'brightness(0.5)',
                transition: 'all 0.5s'
              }}>
                🏠
                <span style={{ fontSize: '0.65rem', display: 'block', color: '#fff', textAlign: 'center' }}>H-3</span>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '10px' }}>
            {isGridPowered ? (
              <button className="bubble-btn green" onClick={() => { playSparkle(); setStep(3); }} style={{ padding: '14px 40px', fontSize: '1.1rem' }}>
                Activate Circuit! 🏆
              </button>
            ) : (
              <div style={{
                color: 'var(--text-dark)',
                background: 'rgba(255,255,255,0.7)',
                border: '3px solid #000',
                padding: '6px 20px',
                fontSize: '1.2rem',
                fontWeight: 'bold'
              }}>
                Align all wire terminals to power the grid!
              </div>
            )}
          </div>
        </div>
      )}

      {/* STEP 3: Complete */}
      {step === 3 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px', marginTop: '30px', maxWidth: '550px' }}>
          <AnimalGuide
            character="owl"
            text="Exquisite engineering! Clean power flows cleanly through the network, bringing safe carbon-free lighting to our village. Saving energy is a victory for the owl kingdom!"
          />

          <div style={{
            background: 'white',
            border: '5px solid #000',
            boxShadow: '0 8px 0 rgba(0,0,0,0.25), inset -4px -4px 0 #9ca3af, inset 4px 4px 0 #fff',
            padding: '20px',
            textAlign: 'center'
          }}>
            <h3 style={{ fontSize: '0.8rem', color: 'var(--color-energy)', marginBottom: '8px' }}>☀️ Energy Expert Badge Unlocked!</h3>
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
