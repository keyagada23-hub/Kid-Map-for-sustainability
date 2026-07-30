import React, { useState } from 'react';
import { playPop, playSparkle } from '../utils/soundEffects';
import { 
  PixelForestIcon, 
  PixelOceanIcon, 
  PixelVillageIcon, 
  PixelEnergyIcon, 
  PixelFarmIcon, 
  PixelGardenIcon 
} from './PixelIcons';

const zones = [
  {
    id: 'forest',
    name: 'Forest Zone 🌳',
    character: 'fox',
    themeColor: 'var(--color-forest)',
    bg: 'var(--color-forest-bg)',
    coordinates: { x: 23, y: 28 }
  },
  {
    id: 'ocean',
    name: 'Ocean Zone 🌊',
    character: 'penguin',
    themeColor: 'var(--color-ocean)',
    bg: 'var(--color-ocean-bg)',
    coordinates: { x: 20, y: 72 }
  },
  {
    id: 'village',
    name: 'Eco Village 🏡',
    character: 'panda',
    themeColor: 'var(--color-village)',
    bg: 'var(--color-village-bg)',
    coordinates: { x: 48, y: 55 }
  },
  {
    id: 'energy',
    name: 'Energy Station ☀️',
    character: 'owl',
    themeColor: 'var(--color-energy)',
    bg: 'var(--color-energy-bg)',
    coordinates: { x: 78, y: 28 }
  },
  {
    id: 'farm',
    name: 'Sustainable Farm 🌾',
    character: 'pig',
    themeColor: 'var(--color-farm)',
    bg: 'var(--color-farm-bg)',
    coordinates: { x: 76, y: 68 }
  },
  {
    id: 'garden',
    name: 'Pollinator Garden 🐝',
    character: 'bee',
    themeColor: 'var(--color-garden)',
    bg: 'var(--color-garden-bg)',
    coordinates: { x: 48, y: 80 }
  }
];

const hiddenObjectsConfig = [
  { id: 'bottle', name: 'Plastic Bottle 🧴', emoji: '🧴', x: 10, y: 55, hint: 'Floated near the west shore!' },
  { id: 'battery', name: 'Old Battery 🔋', emoji: '🔋', x: 57, y: 44, hint: 'Hidden near the village pathway!' },
  { id: 'glass', name: 'Glass Bottle 🍾', emoji: '🍾', x: 86, y: 80, hint: 'Washed up on the farm sands!' },
  { id: 'paper', name: 'Paper Ball 📄', emoji: '📄', x: 34, y: 22, hint: 'Lying in the north forest clearing!' },
  { id: 'can', name: 'Metal Can 🥫', emoji: '🥫', x: 84, y: 46, hint: 'Left near the energy station fences!' }
];

export default function InteractiveMap({
  stars,
  level,
  xp,
  levelTitle,
  unlockedZones,
  foundHiddenObjects,
  onFindHiddenObject,
  onLaunchGame,
  onLaunchQuiz,
  onOpenGarden,
  onOpenAchievements
}) {
  const [selectedZone, setSelectedZone] = useState(null);

  const handleZoneClick = (zone) => {
    playPop();
    setSelectedZone(zone);
  };

  const handleTrashClick = (obj, e) => {
    e.stopPropagation();
    if (foundHiddenObjects.includes(obj.id)) return;
    playSparkle();
    onFindHiddenObject(obj.id, obj.name);
  };

  const isZoneUnlocked = (zoneId) => {
    return unlockedZones.includes(zoneId);
  };

  const currentUnlockedIndex = zones.findIndex(z => !isZoneUnlocked(z.id));
  const nextUnlockableZone = currentUnlockedIndex !== -1 ? zones[currentUnlockedIndex] : null;

  const renderZoneIcon = (zoneId) => {
    switch (zoneId) {
      case 'forest': return <PixelForestIcon size={38} />;
      case 'ocean': return <PixelOceanIcon size={38} />;
      case 'village': return <PixelVillageIcon size={38} />;
      case 'energy': return <PixelEnergyIcon size={38} />;
      case 'farm': return <PixelFarmIcon size={38} />;
      case 'garden': return <PixelGardenIcon size={38} />;
      default: return null;
    }
  };

  return (
    <div style={{
      flex: 1,
      width: '100%',
      position: 'relative',
      background: 'linear-gradient(to bottom, #7dd3fc, #38bdf8)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '20px',
      border: '8px solid #000'
    }}>
      {/* Top Status Bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        maxWidth: '950px',
        marginBottom: '15px',
        zIndex: 100,
        gap: '10px',
        flexWrap: 'wrap'
      }}>
        {/* Achievements Dash & Eco Garden Buttons */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="bubble-btn green" onClick={() => { playPop(); onOpenGarden(); }}>
            🌱 Garden
          </button>
          <button className="bubble-btn purple" onClick={() => { playPop(); onOpenAchievements(); }}>
            🏆 Badges
          </button>
        </div>

        {/* Level and Segmented XP bar (Codédex style) */}
        <div 
          className="star-counter-box" 
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '4px', padding: '6px 12px' }}
          onClick={() => { playPop(); onOpenAchievements(); }}
        >
          <div style={{ fontSize: '0.55rem', fontWeight: 'bold' }}>
            LVL {level}: {levelTitle}
          </div>
          <div className="segmented-xp-bar">
            {Array.from({ length: 10 }).map((_, idx) => {
              const filled = xp > idx * 10;
              return (
                <div key={idx} className={`xp-segment ${filled ? 'filled' : ''}`} />
              );
            })}
          </div>
        </div>

        {/* Stars Counter */}
        <div className="star-counter-box" onClick={() => { playPop(); onOpenAchievements(); }}>
          <span className="star-icon">⭐</span>
          <span>{stars} Stars</span>
        </div>
      </div>

      {/* Map Subtitle/Hint */}
      <div style={{
        zIndex: 10,
        background: '#fff',
        border: '4px solid #000',
        boxShadow: 'inset -2px -2px 0 #9ca3af, inset 2px 2px 0 #fff',
        padding: '6px 20px',
        fontSize: '1.2rem',
        color: 'var(--text-dark)',
        marginBottom: '15px',
        textAlign: 'center'
      }}>
        <span>🔍 Click zones to play & clean hidden trash for stars!</span>
      </div>

      {/* SVG Canvas Map Area */}
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: '900px',
        height: '520px',
        margin: '0 auto',
        border: '8px solid #000',
        background: 'repeating-linear-gradient(45deg, #0284c7, #0284c7 15px, #1e3a8a 15px, #1e3a8a 30px)',
        boxShadow: '0 12px 0 rgba(0,0,0,0.3), inset -6px -6px 0 rgba(0,0,0,0.2)'
      }}>
        <div style={{ position: 'absolute', top: '50px', left: '6%', fontSize: '1.8rem', opacity: 0.35, pointerEvents: 'none' }} className="anim-retro-float">〰️〰️</div>
        <div style={{ position: 'absolute', bottom: '70px', right: '8%', fontSize: '1.8rem', opacity: 0.3, pointerEvents: 'none' }} className="anim-retro-float">〰️</div>

        <svg viewBox="0 0 900 520" style={{ width: '100%', height: '100%', display: 'block' }}>
          <path d="M 0,100 L 900,100 M 0,200 L 900,200 M 0,300 L 900,300 M 0,400 L 900,400 M 0,500 L 900,500" stroke="rgba(255,255,255,0.06)" strokeWidth="3" fill="none"/>
          <path d="M 100,0 L 100,520 M 200,0 L 200,520 M 300,0 L 300,520 M 400,0 L 400,520 M 500,0 L 500,520 M 600,0 L 600,520 M 700,0 L 700,520 M 800,0 L 800,520" stroke="rgba(255,255,255,0.06)" strokeWidth="3" fill="none"/>

          <polygon
            points="
              90,290 120,160 230,50 480,50 730,50 850,160 860,300 830,400
              670,500 450,500 230,500 120,400 90,290
            "
            fill="#38bdf8"
            stroke="#000"
            strokeWidth="3.5"
          />

          <polygon
            points="
              110,285 140,170 240,70 480,70 710,70 830,170 840,295 810,390
              660,490 450,490 240,490 140,390 110,285
            "
            fill="#fef08a"
            stroke="#000"
            strokeWidth="4"
          />

          <polygon
            points="
              140,270 160,180 250,90 470,90 680,90 790,180 800,280 775,360
              640,460 450,460 260,460 170,360 140,270
            "
            fill="#4ade80"
            stroke="#000"
            strokeWidth="4.5"
          />

          {/* Geography details */}
          <path d="M 450,220 L 400,220 L 400,280 L 320,280 L 320,320 L 220,320 L 220,360 L 140,360" fill="none" stroke="#0284c7" strokeWidth="18" strokeLinecap="square" />
          <path d="M 450,220 L 400,220 L 400,280 L 320,280 L 320,320 L 220,320 L 220,360 L 140,360" fill="none" stroke="#38bdf8" strokeWidth="10" strokeLinecap="square" />

          <polygon points="450,220 420,160 480,160" fill="#6b7280" stroke="#000" strokeWidth="2.5" />
          <polygon points="435,190 420,160 450,160" fill="#fff" />
          <polygon points="500,240 460,180 540,180" fill="#4b5563" stroke="#000" strokeWidth="2.5" />
          <polygon points="480,210 460,180 510,180" fill="#fff" />
          <polygon points="420,260 380,200 450,200" fill="#374151" stroke="#000" strokeWidth="2.5" />
          <polygon points="400,230 380,200 420,200" fill="#fff" />

          <polygon points="680,130 800,130 800,240 680,240" fill="#9ca3af" stroke="#000" strokeWidth="4" />
          <polygon points="670,120 790,120 790,230 670,230" fill="#d1d5db" />
          <path d="M 680,240 L 800,240" stroke="#000" strokeWidth="5" />

          {/* Forest details */}
          <g transform="translate(180, 110) scale(0.65)">
            <polygon points="20,0 0,40 40,40" fill="#14532d" stroke="#000" strokeWidth="2"/>
            <polygon points="20,15 5,50 35,50" fill="#15803d" stroke="#000" strokeWidth="2"/>
          </g>
          <g transform="translate(210, 100) scale(0.7)">
            <polygon points="20,0 0,40 40,40" fill="#14532d" stroke="#000" strokeWidth="2"/>
            <polygon points="20,15 5,50 35,50" fill="#16a34a" stroke="#000" strokeWidth="2"/>
          </g>
          <g transform="translate(240, 115) scale(0.6)">
            <polygon points="20,0 0,40 40,40" fill="#15803d" stroke="#000" strokeWidth="2"/>
            <polygon points="20,15 5,50 35,50" fill="#22c55e" stroke="#000" strokeWidth="2"/>
          </g>
          <g transform="translate(170, 200) scale(0.7)">
            <polygon points="20,0 0,40 40,40" fill="#14532d" stroke="#000" strokeWidth="2"/>
            <polygon points="20,15 5,50 35,50" fill="#15803d" stroke="#000" strokeWidth="2"/>
          </g>
          <g transform="translate(200, 210) scale(0.8)">
            <polygon points="20,0 0,40 40,40" fill="#166534" stroke="#000" strokeWidth="2"/>
            <polygon points="20,15 5,50 35,50" fill="#16a34a" stroke="#000" strokeWidth="2"/>
          </g>
          <g transform="translate(250, 190) scale(0.7)">
            <polygon points="20,0 0,40 40,40" fill="#14532d" stroke="#000" strokeWidth="2"/>
            <polygon points="20,15 5,50 35,50" fill="#22c55e" stroke="#000" strokeWidth="2"/>
          </g>

          {/* Farm details */}
          <g transform="translate(760, 310)">
            <rect x="0" y="10" width="40" height="25" fill="#dc2626" stroke="#000" strokeWidth="3" />
            <polygon points="20,0 -5,12 45,12" fill="#fff" stroke="#000" strokeWidth="3" />
            <rect x="12" y="20" width="16" height="15" fill="#f87171" stroke="#000" strokeWidth="2.5" />
            <line x1="12" y1="20" x2="28" y2="35" stroke="#fff" strokeWidth="2" />
            <line x1="28" y1="20" x2="12" y2="35" stroke="#fff" strokeWidth="2" />
          </g>
          <rect x="650" y="380" width="60" height="40" fill="#b45309" stroke="#000" strokeWidth="3" />
          <line x1="660" y1="380" x2="660" y2="420" stroke="#78350f" strokeWidth="4" />
          <line x1="680" y1="380" x2="680" y2="420" stroke="#78350f" strokeWidth="4" />
          <line x1="700" y1="380" x2="700" y2="420" stroke="#78350f" strokeWidth="4" />
          <circle cx="660" cy="390" r="3" fill="#22c55e" />
          <circle cx="660" cy="410" r="3" fill="#22c55e" />
          <circle cx="680" cy="395" r="3" fill="#22c55e" />
          <circle cx="680" cy="415" r="3" fill="#22c55e" />
          <circle cx="700" cy="390" r="3" fill="#22c55e" />
          <circle cx="700" cy="410" r="3" fill="#22c55e" />

          {/* Village details */}
          <g transform="translate(380, 130)">
            <rect x="0" y="8" width="24" height="18" fill="#f3f4f6" stroke="#000" strokeWidth="2" />
            <polygon points="12,0 -2,8 26,8" fill="#3b82f6" stroke="#000" strokeWidth="2" />
            <rect x="8" y="16" width="8" height="10" fill="#7c2d12" stroke="#000" strokeWidth="1.5" />
          </g>
          <g transform="translate(560, 140)">
            <rect x="0" y="8" width="28" height="18" fill="#e5e7eb" stroke="#000" strokeWidth="2" />
            <polygon points="14,0 -2,8 30,8" fill="#eab308" stroke="#000" strokeWidth="2" />
            <rect x="10" y="16" width="8" height="10" fill="#7c2d12" stroke="#000" strokeWidth="1.5" />
          </g>

          {/* Garden details */}
          <circle cx="400" cy="410" r="6" fill="#ec4899" stroke="#000" strokeWidth="1.5" />
          <circle cx="415" cy="420" r="7" fill="#facc15" stroke="#000" strokeWidth="1.5" />
          <circle cx="385" cy="425" r="5" fill="#3b82f6" stroke="#000" strokeWidth="1.5" />
          <circle cx="560" cy="410" r="6" fill="#ef4444" stroke="#000" strokeWidth="1.5" />
          <circle cx="580" cy="425" r="7" fill="#a78bfa" stroke="#000" strokeWidth="1.5" />
          <circle cx="545" cy="430" r="5" fill="#ec4899" stroke="#000" strokeWidth="1.5" />

          {/* Energy details */}
          <g transform="translate(680, 140)">
            <rect x="0" y="0" width="30" height="20" fill="#1e2937" stroke="#000" strokeWidth="2" />
            <line x1="15" y1="0" x2="15" y2="20" stroke="#9ca3af" strokeWidth="1" />
            <line x1="0" y1="10" x2="30" y2="10" stroke="#9ca3af" strokeWidth="1" />
          </g>
          <g transform="translate(720, 140)">
            <rect x="0" y="0" width="30" height="20" fill="#1e2937" stroke="#000" strokeWidth="2" />
            <line x1="15" y1="0" x2="15" y2="20" stroke="#9ca3af" strokeWidth="1" />
            <line x1="0" y1="10" x2="30" y2="10" stroke="#9ca3af" strokeWidth="1" />
          </g>

          {/* Bridges */}
          <g transform="translate(200, 310)">
            <rect x="0" y="0" width="40" height="20" fill="#d97706" stroke="#000" strokeWidth="2.5" />
            <line x1="8" y1="0" x2="8" y2="20" stroke="#000" strokeWidth="2.5" />
            <line x1="16" y1="0" x2="16" y2="20" stroke="#000" strokeWidth="2.5" />
            <line x1="24" y1="0" x2="24" y2="20" stroke="#000" strokeWidth="2.5" />
            <line x1="32" y1="0" x2="32" y2="20" stroke="#000" strokeWidth="2.5" />
          </g>

          {/* Ocean Lighthouse */}
          <g transform="translate(80, 410)">
            <polygon points="5,40 10,0 20,0 25,40" fill="#ef4444" stroke="#000" strokeWidth="2.5" />
            <rect x="8" y="20" width="9" height="10" fill="white" />
            <rect x="11" y="-5" width="8" height="8" fill="#facc15" stroke="#000" strokeWidth="2" />
            <polygon points="15,-10 9,-5 21,-5" fill="#374151" stroke="#000" strokeWidth="2" />
          </g>

          {/* Animated Windmill */}
          <g transform="translate(740, 240)">
            <polygon points="-8,50 -3,0 3,0 8,50" fill="#9ca3af" stroke="#000" strokeWidth="2.5" />
            <g style={{ animation: 'spinWindmill 10s linear infinite', transformOrigin: '0px 0px' }}>
              <polygon points="-3,0 -3,-42 3,-42 3,0" fill="white" stroke="#000" strokeWidth="2" />
              <polygon points="0,-3 36,18 32,24 -4,3" fill="white" stroke="#000" strokeWidth="2" />
              <polygon points="0,3 -36,18 -32,24 4,3" fill="white" stroke="#000" strokeWidth="2" />
            </g>
            <rect x="-6" y="-6" width="12" height="12" fill="#fbbf24" stroke="#000" strokeWidth="2" />
          </g>

          <path d="M 230,180 L 370,180 L 370,280 L 500,280 L 500,330 L 680,330" fill="none" stroke="#000" strokeWidth="4" strokeDasharray="12, 10" opacity="0.5" />
          <path d="M 220,370 L 350,370 L 350,280 L 500,280 L 500,180 L 680,180" fill="none" stroke="#000" strokeWidth="4" strokeDasharray="12, 10" opacity="0.5" />
        </svg>

        {/* Hotspots */}
        {zones.map((zone) => {
          const unlocked = isZoneUnlocked(zone.id);
          const isSelected = selectedZone?.id === zone.id;

          const nextToUnlock = nextUnlockableZone?.id === zone.id;
          let glowStyle = {};
          if (nextToUnlock) {
            glowStyle = {
              animation: 'pulseGlow 2s infinite',
              border: '4px dashed #fbbf24'
            };
          }

          return (
            <button
              key={zone.id}
              onClick={() => handleZoneClick(zone)}
              style={{
                position: 'absolute',
                left: `${zone.coordinates.x}%`,
                top: `${zone.coordinates.y}%`,
                transform: 'translate(-50%, -50%)',
                width: '64px',
                height: '64px',
                background: unlocked ? '#fff' : '#9ca3af',
                border: '4px solid #000',
                boxShadow: isSelected 
                  ? 'inset -4px -4px 0 #9ca3af, inset 4px 4px 0 #fff, 0 0 20px #fff' 
                  : 'inset -4px -4px 0 #4b5563, inset 4px 4px 0 #fff, 0 4px 0 #000',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: unlocked ? 1 : 0.75,
                zIndex: isSelected ? 40 : 20,
                ...glowStyle
              }}
              className="anim-retro-float hover-grow"
              onMouseEnter={() => {
                if (unlocked) playPop();
              }}
            >
              {unlocked ? renderZoneIcon(zone.id) : '🔒'}
            </button>
          );
        })}

        {/* Hidden trash objects */}
        {hiddenObjectsConfig.map((obj) => {
          const found = foundHiddenObjects.includes(obj.id);
          if (found) return null;

          return (
            <div
              key={obj.id}
              className="hidden-object"
              style={{
                left: `${obj.x}%`,
                top: `${obj.y}%`
              }}
              onClick={(e) => handleTrashClick(obj, e)}
            >
              {obj.emoji}
            </div>
          );
        })}
      </div>

      {/* Selected Location Information Card Overlay */}
      {selectedZone && (
        <div
          className="map-overlay-card"
          style={{
            bottom: '30px',
            borderColor: '#000',
            width: '90%',
            maxWidth: '500px',
            margin: '0 auto',
            zIndex: 100,
            position: 'absolute'
          }}
        >
          <button
            className="modal-close-btn"
            style={{ top: '8px', right: '8px' }}
            onClick={() => { playPop(); setSelectedZone(null); }}
          >
            ×
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', width: '100%', textAlign: 'left' }}>
            <span style={{ background: '#e5e7eb', border: '3px solid #000', width: '55px', height: '55px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {renderZoneIcon(selectedZone.id)}
            </span>
            <div>
              <h3 style={{ margin: 0, fontSize: '0.75rem', color: selectedZone.themeColor }}>{selectedZone.name}</h3>
              <p style={{ margin: 0, fontSize: '1.15rem', fontWeight: 'bold' }}>
                Guide: {selectedZone.id === 'forest' && 'Oliver the Fox'}
                {selectedZone.id === 'ocean' && 'Penny the Penguin'}
                {selectedZone.id === 'village' && 'Pipo the Panda'}
                {selectedZone.id === 'energy' && 'Otis the Owl'}
                {selectedZone.id === 'farm' && 'Barnaby the Pig'}
                {selectedZone.id === 'garden' && 'Buzzberry the Bee'}
              </p>
            </div>
          </div>

          <p style={{ fontSize: '1.25rem', margin: '5px 0 10px 0', textAlign: 'left', lineHeight: '1.2' }}>
            {selectedZone.description}
          </p>

          {!isZoneUnlocked(selectedZone.id) ? (
            <div style={{
              background: '#fee2e2',
              border: '4px solid #000',
              padding: '10px 15px',
              fontSize: '1.2rem',
              fontWeight: 'bold',
              color: '#dc2626',
              width: '100%'
            }}>
              🔒 COMPLETE PREVIOUS ZONES TO UNLOCK!
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
              <button
                className="bubble-btn green"
                style={{ flex: 1, padding: '12px 0' }}
                onClick={() => { playPop(); onLaunchGame(selectedZone.id); }}
              >
                PLAY GAME
              </button>
              <button
                className="bubble-btn purple"
                style={{ flex: 1, padding: '12px 0' }}
                onClick={() => { playPop(); onLaunchQuiz(selectedZone.id); }}
              >
                TAKE QUIZ
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
