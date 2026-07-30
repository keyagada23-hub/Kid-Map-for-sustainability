import React from 'react';
import { playPop } from '../utils/soundEffects';
import { 
  PixelForestIcon, 
  PixelOceanIcon, 
  PixelVillageIcon, 
  PixelEnergyIcon, 
  PixelFarmIcon, 
  PixelGardenIcon,
  PixelStarIcon
} from './PixelIcons';

const badgeList = [
  { id: 'forest', name: 'Tree Protector', desc: 'Plant seedlings & sort conveyor rubbish', color: 'var(--color-forest)' },
  { id: 'ocean', name: 'Ocean Hero', desc: 'Clean plastics with a recycling basket', color: 'var(--color-ocean)' },
  { id: 'village', name: 'Recycling Master', desc: 'Complete a full daily green schedule', color: 'var(--color-village)' },
  { id: 'energy', name: 'Energy Expert', desc: 'Solve the solar cable routing puzzle', color: 'var(--color-energy)' },
  { id: 'farm', name: 'Eco Farmer', desc: 'Water organic crops & pull weeds', color: 'var(--color-farm)' },
  { id: 'garden', name: 'Bee Friend', desc: 'Navigate Buzzberry past pesticide clouds', color: 'var(--color-garden)' }
];

const generateBlockProgress = (percentage) => {
  const totalBlocks = 10;
  const activeBlocks = Math.round((percentage / 100) * totalBlocks);
  const inactiveBlocks = totalBlocks - activeBlocks;
  return '█'.repeat(activeBlocks) + '░'.repeat(inactiveBlocks);
};

export default function AchievementDashboard({ stars, progress, badges, onClose, onReset }) {
  const handleResetClick = () => {
    if (window.confirm('RESET ECO ADVENTURE? This will clear all stars, progress, and badges!')) {
      playPop();
      onReset();
    }
  };

  const renderBadgeIcon = (id) => {
    switch (id) {
      case 'forest': return <PixelForestIcon size={44} />;
      case 'ocean': return <PixelOceanIcon size={44} />;
      case 'village': return <PixelVillageIcon size={44} />;
      case 'energy': return <PixelEnergyIcon size={44} />;
      case 'farm': return <PixelFarmIcon size={44} />;
      case 'garden': return <PixelGardenIcon size={44} />;
      default: return null;
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '650px', border: '8px solid #000', padding: '24px' }}>
        <button className="modal-close-btn" onClick={() => { playPop(); onClose(); }}>×</button>

        <h2 style={{ textAlign: 'center', fontSize: '0.85rem', marginBottom: '20px', color: 'var(--color-forest)' }}>
          🏆 Achievements
        </h2>

        {/* Stars Panel */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '15px',
          background: 'var(--color-star-bg)',
          border: '4px solid #000',
          padding: '15px',
          marginBottom: '20px',
          boxShadow: 'inset -2px -2px 0 #9ca3af'
        }}>
          <PixelStarIcon size={44} />
          <div>
            <h3 style={{ fontSize: '1.4rem', color: 'var(--text-dark)' }}>{stars} Eco Stars</h3>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-light)', fontWeight: 'bold' }}>
              Complete zones to earn more!
            </p>
          </div>
        </div>

        {/* Progress Tracker Section */}
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ fontSize: '0.75rem', marginBottom: '12px', borderBottom: '4px solid #000', paddingBottom: '5px' }}>
            🌍 Zone Progress
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {Object.keys(progress).map((zoneKey) => {
              const value = progress[zoneKey] || 0;
              const badge = badgeList.find(b => b.id === zoneKey);
              if (!badge) return null;

              return (
                <div key={zoneKey} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 'bold', fontSize: '1.25rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      {renderBadgeIcon(zoneKey)} {badge.name}
                    </span>
                    <span style={{ fontFamily: 'monospace', fontSize: '1.15rem' }}>
                      {generateBlockProgress(value)} {value}%
                    </span>
                  </div>
                  {/* Blocky progress bar */}
                  <div style={{
                    width: '100%',
                    height: '14px',
                    background: '#e5e7eb',
                    border: '3px solid #000',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${value}%`,
                      height: '100%',
                      background: badge.color
                    }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Badges Section */}
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ fontSize: '0.75rem', marginBottom: '12px', borderBottom: '4px solid #000', paddingBottom: '5px' }}>
            🏅 Badges Unlocked
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
            gap: '10px',
            marginTop: '8px'
          }}>
            {badgeList.map((badge) => {
              const isUnlocked = badges.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  style={{
                    border: '4px solid #000',
                    padding: '8px',
                    textAlign: 'center',
                    background: isUnlocked ? 'white' : '#e5e7eb',
                    opacity: isUnlocked ? 1 : 0.6,
                    filter: isUnlocked ? 'none' : 'grayscale(100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                    boxShadow: isUnlocked ? 'inset -2px -2px 0 #9ca3af' : 'none'
                  }}
                >
                  <span style={{ marginBottom: '2px', display: 'inline-flex' }}>
                    {renderBadgeIcon(badge.id)}
                  </span>
                  <span style={{ fontSize: '1.15rem', fontWeight: 'bold', lineHeight: 1.1 }}>
                    {badge.name}
                  </span>
                  <span style={{
                    fontSize: '0.95rem',
                    fontWeight: 'bold',
                    color: isUnlocked ? badge.color : 'var(--text-light)'
                  }}>
                    {isUnlocked ? 'UNLOCKED' : 'LOCKED'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reset Action */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
          <button
            className="bubble-btn"
            style={{ padding: '8px 15px', fontSize: '0.65rem', background: '#fee2e2', color: '#dc2626' }}
            onClick={handleResetClick}
          >
            RESET GAME 🔄
          </button>
          <button
            className="bubble-btn green"
            style={{ padding: '8px 20px', fontSize: '0.65rem' }}
            onClick={() => { playPop(); onClose(); }}
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}
