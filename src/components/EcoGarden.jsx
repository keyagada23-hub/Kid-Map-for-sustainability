import React from 'react';
import { playPop, playSparkle, playWrong } from '../utils/soundEffects';

const itemConfig = {
  tree: { label: 'Seedling 🌱', cost: 30, emoji: '🌳', category: 'plant' },
  flower: { label: 'Wildflower 🌸', cost: 15, emoji: '🌻', category: 'plant' },
  animal: { label: 'Animal 🐰', cost: 60, emoji: '🐿️', category: 'animal' }
};

const animalEmojis = ['🐇', '🐿️', '🦊', '🦔', '🐦', '🦋', '🐸'];
const flowerEmojis = ['🌻', '🌸', '🌹', '🌷', '🌼', '🌺'];
const treeEmojis = ['🌳', '🌲', '🌴', '🌿', '🌱'];

export default function EcoGarden({ stars, gardenItems, onAddItem, onDeductStars, onClose }) {
  const handlePurchase = (type) => {
    const cost = itemConfig[type].cost;
    if (stars < cost) {
      playWrong();
      alert('You need more Eco Stars to buy this! Keep playing activities to earn stars.');
      return;
    }

    playSparkle();
    onDeductStars(cost);

    let emoji = '🌱';
    if (type === 'animal') {
      emoji = animalEmojis[Math.floor(Math.random() * animalEmojis.length)];
    } else if (type === 'flower') {
      emoji = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
    } else if (type === 'tree') {
      emoji = treeEmojis[Math.floor(Math.random() * treeEmojis.length)];
    }

    // Coordinates in the meadow (stays on the grass hills)
    const x = Math.floor(Math.random() * 85) + 5;
    const y = Math.floor(Math.random() * 30) + 55;

    const newItem = {
      id: Date.now(),
      type,
      emoji,
      x,
      y,
      scale: 0.8 + Math.random() * 0.4
    };

    onAddItem(newItem);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '750px', border: '8px solid #000', padding: '24px' }}>
        <button className="modal-close-btn" onClick={() => { playPop(); onClose(); }}>×</button>

        <h2 style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--color-forest)', marginBottom: '8px' }}>
          🌱 Pixel Eco Garden
        </h2>
        <p style={{ textAlign: 'center', color: 'var(--text-light)', fontWeight: 'bold', fontSize: '1.25rem', marginBottom: '20px' }}>
          Spend Eco Stars to plant flowers and attract wild animals!
        </p>

        {/* Garden Canvas */}
        <div style={{
          position: 'relative',
          width: '100%',
          height: '260px',
          background: 'linear-gradient(to bottom, #7dd3fc 0%, #a5f3fc 60%, #4ade80 60%)', // sky & grass
          border: '5px solid #000',
          overflow: 'hidden',
          boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.15)'
        }}>
          {/* Clouds */}
          <div style={{
            position: 'absolute',
            top: '20px',
            left: '10%',
            fontSize: '1.5rem',
            opacity: 0.5,
            animation: 'retroCloudDrift 20s linear infinite'
          }}>☁️☁️</div>
          <div style={{
            position: 'absolute',
            top: '40px',
            right: '15%',
            fontSize: '2rem',
            opacity: 0.4,
            animation: 'retroCloudDrift 25s linear infinite reverse'
          }}>☁️</div>

          {/* Stepped Mountains in background */}
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            height: '110px',
            zIndex: 1,
            pointerEvents: 'none'
          }}>
            <svg viewBox="0 0 500 110" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
              {/* Jagged hill outlines */}
              <polygon points="0,110 100,50 220,110" fill="#15803d" stroke="#000" strokeWidth="2.5" />
              <polygon points="180,110 320,40 450,110" fill="#166534" stroke="#000" strokeWidth="2.5" />
              <polygon points="350,110 440,60 500,110" fill="#15803d" stroke="#000" strokeWidth="2.5" />
            </svg>
          </div>

          {/* Sun */}
          <div style={{
            position: 'absolute',
            top: '15px',
            right: '25px',
            fontSize: '2.5rem',
            animation: 'retroFloat 6s steps(4) infinite'
          }}>☀️</div>

          {/* Placed Garden Items */}
          {gardenItems.length === 0 ? (
            <div style={{
              position: 'absolute',
              top: '68%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              color: 'white',
              fontSize: '1.35rem',
              fontWeight: 'bold',
              zIndex: 5,
              textShadow: '2px 2px 0 #000',
              textAlign: 'center',
              width: '80%'
            }}>
              Your garden is quiet. Buy seeds and invite animals below! 🌱
            </div>
          ) : (
            gardenItems.map((item) => (
              <div
                key={item.id}
                style={{
                  position: 'absolute',
                  left: `${item.x}%`,
                  top: `${item.y}%`,
                  fontSize: `${1.8 * item.scale}rem`,
                  transform: 'translate(-50%, -100%)',
                  zIndex: Math.floor(item.y),
                  cursor: 'default',
                  userSelect: 'none',
                  animation: 'popIn 0.4s steps(4)'
                }}
                className={item.type === 'animal' ? 'anim-retro-float' : 'anim-pixel-wiggle'}
              >
                {item.emoji}
              </div>
            ))
          )}
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '15px',
          fontWeight: 'bold',
          background: '#f3f4f6',
          padding: '10px 15px',
          border: '4px solid #000',
          fontSize: '1.25rem'
        }}>
          <span>Items: {gardenItems.length} (🌳 {gardenItems.filter(i => i.type === 'tree').length} | 🌸 {gardenItems.filter(i => i.type === 'flower').length} | 🐰 {gardenItems.filter(i => i.type === 'animal').length})</span>
          <span style={{ color: 'var(--color-energy)' }}>⭐ {stars} Stars</span>
        </div>

        {/* Nursery Shop Controls */}
        <div style={{ marginTop: '24px' }}>
          <h3 style={{ fontSize: '0.75rem', marginBottom: '12px', borderBottom: '4px solid #000', paddingBottom: '4px' }}>
            🛒 Eco Seed Nursery
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '15px'
          }}>
            {Object.keys(itemConfig).map((type) => {
              const item = itemConfig[type];
              const colorClass = type === 'tree' ? 'green' : type === 'flower' ? 'pink' : 'purple';
              return (
                <div
                  key={type}
                  style={{
                    border: '4px solid #000',
                    padding: '12px',
                    textAlign: 'center',
                    background: 'white',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    boxShadow: '0 4px 0 #000, inset -2px -2px 0 #9ca3af'
                  }}
                >
                  <span style={{ fontSize: '2.5rem' }}>
                    {type === 'tree' ? '🌱' : type === 'flower' ? '🌸' : '🐰'}
                  </span>
                  <div>
                    <h4 style={{ fontSize: '1.25rem', margin: 0, fontWeight: 'bold' }}>{item.label}</h4>
                    <span style={{ color: 'var(--color-energy)', fontWeight: 'bold', fontSize: '1.2rem' }}>
                      ⭐ {item.cost} Stars
                    </span>
                  </div>
                  <button
                    className={`bubble-btn ${colorClass}`}
                    style={{ width: '100%', padding: '6px 0', fontSize: '0.65rem' }}
                    onClick={() => handlePurchase(type)}
                  >
                    BUY SEED
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '25px' }}>
          <button
            className="bubble-btn green"
            style={{ padding: '10px 40px', fontSize: '0.8rem' }}
            onClick={() => { playPop(); onClose(); }}
          >
            Back to Map 🌍
          </button>
        </div>
      </div>
    </div>
  );
}
