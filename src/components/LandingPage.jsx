import React from 'react';
import { playPop, playSparkle } from '../utils/soundEffects';
import { 
  PixelForestIcon, 
  PixelOceanIcon, 
  PixelVillageIcon, 
  PixelEnergyIcon, 
  PixelFarmIcon, 
  PixelGardenIcon 
} from './PixelIcons';

export default function LandingPage({ userName, onStart }) {
  const handleStart = () => {
    playSparkle();
    onStart();
  };

  return (
    <div className="landing-page-container">
      {/* CSS style injection for falling leaves particles */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fallLeaf {
          0% { transform: translateY(-50px) translateX(0) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(100vh) translateX(100px) rotate(360deg); opacity: 0; }
        }
        .falling-leaf {
          position: absolute;
          pointer-events: none;
          z-index: 5;
          animation: fallLeaf 10s linear infinite;
        }
      `}} />

      {/* Falling Leaf Particles */}
      <span className="falling-leaf" style={{ left: '10%', animationDelay: '0s', animationDuration: '8s', fontSize: '1.5rem' }}>🍁</span>
      <span className="falling-leaf" style={{ left: '30%', animationDelay: '3s', animationDuration: '12s', fontSize: '1.2rem' }}>🍃</span>
      <span className="falling-leaf" style={{ left: '55%', animationDelay: '1s', animationDuration: '10s', fontSize: '1.6rem' }}>🍂</span>
      <span className="falling-leaf" style={{ left: '75%', animationDelay: '5s', animationDuration: '9s', fontSize: '1.4rem' }}>🍁</span>
      <span className="falling-leaf" style={{ left: '90%', animationDelay: '2s', animationDuration: '11s', fontSize: '1.3rem' }}>🍃</span>

      {/* Multi-Layered Clouds for Parallax Effect */}
      <div style={{ position: 'absolute', top: '5%', left: '2%', fontSize: '1.8rem', opacity: 0.4, animation: 'retroCloudDrift 50s linear infinite', pointerEvents: 'none' }}>☁️</div>
      <div style={{ position: 'absolute', top: '12%', right: '5%', fontSize: '2rem', opacity: 0.35, animation: 'retroCloudDrift 60s linear infinite reverse', pointerEvents: 'none' }}>☁️</div>
      <div style={{ position: 'absolute', top: '8%', left: '35%', fontSize: '3rem', opacity: 0.65, animation: 'retroCloudDrift 35s linear infinite', pointerEvents: 'none' }}>☁️☁️</div>
      <div style={{ position: 'absolute', top: '22%', left: '15%', fontSize: '2.5rem', opacity: 0.6, animation: 'retroCloudDrift 42s linear infinite reverse', pointerEvents: 'none' }}>☁️</div>
      <div style={{ position: 'absolute', top: '15%', right: '20%', fontSize: '3.8rem', opacity: 0.8, animation: 'retroCloudDrift 24s linear infinite', pointerEvents: 'none' }}>☁️</div>

      {/* Vector Pixel-Art RPG Backdrop Landscape */}
      <div className="landing-backdrop-mountains">
        <svg viewBox="0 0 1000 380" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
          {/* Distant Mountains */}
          <polygon points="200,380 350,180 500,380" fill="#6b7280" stroke="#000" strokeWidth="3" />
          <polygon points="50,380 180,240 310,380" fill="#4b5563" stroke="#000" strokeWidth="3" />
          <polygon points="700,380 820,190 940,380" fill="#6b7280" stroke="#000" strokeWidth="3" />

          {/* Middle Mountains */}
          <polygon points="120,380 250,150 380,380" fill="#047857" stroke="#000" strokeWidth="4" />
          <polygon points="630,380 750,170 870,380" fill="#065f46" stroke="#000" strokeWidth="4" />
          <polygon points="450,380 550,210 650,380" fill="#047857" stroke="#000" strokeWidth="4" />

          {/* Lower Hills */}
          <path d="M-50,320 Q200,260 500,310 T1050,300 L1050,385 L-50,385 Z" fill="#15803d" stroke="#000" strokeWidth="4.5" />
          <path d="M-50,350 Q300,310 650,340 T1050,335 L1050,385 L-50,385 Z" fill="#166534" stroke="#000" strokeWidth="3" opacity="0.9" />

          {/* Winding Pathway */}
          <polygon points="490,310 510,310 550,380 430,380" fill="#d97706" stroke="#000" strokeWidth="3.5" />

          {/* Fence Posts */}
          <rect x="440" y="325" width="6" height="15" fill="#78350f" stroke="#000" strokeWidth="2" />
          <rect x="455" y="340" width="6" height="18" fill="#78350f" stroke="#000" strokeWidth="2" />
          <rect x="548" y="325" width="6" height="15" fill="#78350f" stroke="#000" strokeWidth="2" />
          <rect x="532" y="340" width="6" height="18" fill="#78350f" stroke="#000" strokeWidth="2" />

          {/* Layered Pine Trees */}
          <g transform="translate(60, 260) scale(0.65)">
            <polygon points="30,0 0,60 60,60" fill="#14532d" stroke="#000" strokeWidth="4"/>
            <polygon points="30,20 5,75 55,75" fill="#15803d" stroke="#000" strokeWidth="4"/>
            <rect x="25" y="75" width="10" height="20" fill="#78350f" stroke="#000" strokeWidth="4"/>
          </g>
          <g transform="translate(110, 275) scale(0.55)">
            <polygon points="30,0 0,60 60,60" fill="#166534" stroke="#000" strokeWidth="4"/>
            <polygon points="30,25 5,80 55,80" fill="#16a34a" stroke="#000" strokeWidth="4"/>
            <rect x="25" y="80" width="10" height="20" fill="#78350f" stroke="#000" strokeWidth="4"/>
          </g>
          <g transform="translate(150, 255) scale(0.75)">
            <polygon points="30,0 0,60 60,60" fill="#14532d" stroke="#000" strokeWidth="4"/>
            <polygon points="30,20 5,75 55,75" fill="#15803d" stroke="#000" strokeWidth="4"/>
            <rect x="25" y="75" width="10" height="20" fill="#78350f" stroke="#000" strokeWidth="4"/>
          </g>
          <g transform="translate(790, 250) scale(0.75)">
            <polygon points="30,0 0,60 60,60" fill="#14532d" stroke="#000" strokeWidth="4"/>
            <polygon points="30,20 5,75 55,75" fill="#15803d" stroke="#000" strokeWidth="4"/>
            <rect x="25" y="75" width="10" height="20" fill="#78350f" stroke="#000" strokeWidth="4"/>
          </g>
          <g transform="translate(850, 265) scale(0.55)">
            <polygon points="30,0 0,60 60,60" fill="#166534" stroke="#000" strokeWidth="4"/>
            <polygon points="30,25 5,80 55,80" fill="#16a34a" stroke="#000" strokeWidth="4"/>
            <rect x="25" y="80" width="10" height="20" fill="#78350f" stroke="#000" strokeWidth="4"/>
          </g>
          <g transform="translate(900, 245) scale(0.68)">
            <polygon points="30,0 0,60 60,60" fill="#14532d" stroke="#000" strokeWidth="4"/>
            <polygon points="30,20 5,75 55,75" fill="#15803d" stroke="#000" strokeWidth="4"/>
            <rect x="25" y="75" width="10" height="20" fill="#78350f" stroke="#000" strokeWidth="4"/>
          </g>
        </svg>
      </div>

      {/* Grassy Meadow Bottom Cover */}
      <div className="landing-bottom-grass">
        <span style={{ fontSize: '1.8rem', animation: 'retroFloat 4s steps(4) infinite' }}>🌸</span>
        <span style={{ fontSize: '1.5rem', animation: 'retroFloat 3s steps(3) infinite 0.5s' }}>🌻</span>
        <span style={{ fontSize: '1.9rem', animation: 'retroFloat 5s steps(5) infinite 0.2s' }}>🌹</span>
        <span style={{ fontSize: '1.4rem', animation: 'retroFloat 3.5s steps(4) infinite 0.7s' }}>🌷</span>
        <span style={{ fontSize: '1.7rem', animation: 'retroFloat 4.2s steps(4) infinite 0.3s' }}>🌼</span>
        <span style={{ fontSize: '1.6rem', animation: 'retroFloat 4.5s steps(4) infinite 0.9s' }}>🌺</span>
      </div>

      {/* Detailed Retro PC Monitor console */}
      <div className="landing-monitor-box">
        {/* Computer Screen */}
        <div className="landing-monitor-screen">
          <span style={{ fontSize: '1.4rem', display: 'block', marginBottom: '2px' }} className="blink">
            (◕‿◕)
          </span>
          <span style={{ fontSize: '0.55rem', letterSpacing: '0.5px' }}>SYS_OK_v1</span>
        </div>

        {/* Chassis Controls */}
        <div style={{ width: '100%', marginTop: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 2px' }}>
          <div style={{ width: '40px', height: '4px', background: '#374151', border: '1px solid #000' }} />
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', border: '1.5px solid #000', animation: 'blink 0.5s step-end infinite' }} />
        </div>

        {/* Screen Stand & Keyboard Base */}
        <div style={{ position: 'absolute', bottom: '-18px', left: '42px', width: '40px', height: '14px', background: '#9ca3af', border: '4px solid #000', borderBottom: 'none', zIndex: -1 }} />
        <div style={{ position: 'absolute', bottom: '-28px', left: '20px', width: '85px', height: '12px', background: '#d1d5db', border: '4px solid #000', boxShadow: 'inset -2px -2px 0 #9ca3af', zIndex: -1 }} />
      </div>

      {/* Main Core Menu UI */}
      <div className="landing-core-menu">
        <div style={{ display: 'flex', gap: '40px', marginBottom: '5px' }}>
          <span style={{ fontSize: '1.8rem', animation: 'retroFloat 2s steps(4) infinite' }}>🦅</span>
          <span style={{ fontSize: '1.3rem', animation: 'retroFloat 3s steps(3) infinite 0.4s' }}>🦅</span>
        </div>

        <p style={{ fontFamily: 'var(--font-pixel-heading)', fontSize: '0.8rem', color: '#000', marginBottom: '15px', letterSpacing: '1px' }}>
          START YOUR
        </p>

        {/* Custom Outlined Title */}
        <h1 className="landing-title-text anim-pixel-wiggle">
          ECO ADVENTURE
        </h1>

        <p style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#fff', textShadow: '2px 2px 0 #000', maxWidth: '520px', lineHeight: '1.4', marginBottom: '30px' }}>
          The most fun and beginner-friendly way to learn sustainability! ✦
        </p>

        {/* Custom Pixel Icons Row */}
        <div className="landing-icons-row">
          <div className="anim-retro-float" style={{ animationDelay: '0.1s' }}><PixelForestIcon size={44} /></div>
          <div className="anim-retro-float" style={{ animationDelay: '0.3s' }}><PixelOceanIcon size={44} /></div>
          <div className="anim-retro-float" style={{ animationDelay: '0.5s' }}><PixelVillageIcon size={44} /></div>
          <div className="anim-retro-float" style={{ animationDelay: '0.7s' }}><PixelEnergyIcon size={44} /></div>
          <div className="anim-retro-float" style={{ animationDelay: '0.9s' }}><PixelFarmIcon size={44} /></div>
          <div className="anim-retro-float" style={{ animationDelay: '1.1s' }}><PixelGardenIcon size={44} /></div>
        </div>

        {/* Gold Bouncing Button */}
        <button
          className="bubble-btn yellow"
          style={{ fontSize: '1.1rem', padding: '16px 40px', animation: 'retroFloat 2s steps(5) infinite', marginBottom: '35px' }}
          onClick={handleStart}
          onMouseEnter={playPop}
        >
          Get started
        </button>

        {/* Fox Dialogue Frame */}
        <div className="landing-dialogue-frame">
          <div style={{ fontSize: '2.5rem', background: 'var(--color-farm-bg)', width: '60px', height: '60px', border: '4px solid #000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            🦊
          </div>
          <div style={{ textAlign: 'left' }}>
            <h3 style={{ color: 'var(--color-farm-light)', fontSize: '0.75rem', margin: 0 }}>Oliver the Fox</h3>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-dark)', margin: '4px 0 0 0', lineHeight: 1.2 }}>
              "Hi, Ranger {userName}! Our eco island has been neglected. Can you help me clean the sea, generate solar power, and plant a pixel garden?"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
