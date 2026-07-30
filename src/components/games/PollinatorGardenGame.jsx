import React, { useState, useEffect } from 'react';
import { playPop, playSparkle, playWrong } from '../../utils/soundEffects';
import AnimalGuide from '../AnimalGuide';
import { PixelHeartIcon } from '../PixelIcons';

const GRID_SIZE = 5;

const initialFlowers = [
  { id: 1, row: 0, col: 4, emoji: '🌹', pollinated: false, name: 'Red Rose' },
  { id: 2, row: 4, col: 0, emoji: '🌻', pollinated: false, name: 'Sunflower' },
  { id: 3, row: 4, col: 4, emoji: '🌷', pollinated: false, name: 'Tulip' },
  { id: 4, row: 2, col: 2, emoji: '🌸', pollinated: false, name: 'Cherry Blossom' }
];

export default function PollinatorGardenGame({ userName, onComplete, onClose }) {
  const [step, setStep] = useState(1); // 1: Intro, 2: Game, 3: Game Over, 4: Done
  const [beePos, setBeePos] = useState({ row: 0, col: 0 });
  const [flowers, setFlowers] = useState(initialFlowers);
  const [hearts, setHearts] = useState(3);
  const [feedback, setFeedback] = useState('');
  
  const [cloudACol, setCloudACol] = useState(1);
  const [cloudBCol, setCloudBCol] = useState(3);
  const [dirA, setDirA] = useState(1);
  const [dirB, setDirB] = useState(-1);

  // Cloud patrol loop
  useEffect(() => {
    if (step !== 2) return;

    const timer = setInterval(() => {
      setCloudACol(c => {
        let nextDir = dirA;
        let nextCol = c + dirA;
        if (nextCol >= 4) {
          nextCol = 4;
          nextDir = -1;
        } else if (nextCol <= 0) {
          nextCol = 0;
          nextDir = 1;
        }
        setDirA(nextDir);
        return nextCol;
      });

      setCloudBCol(c => {
        let nextDir = dirB;
        let nextCol = c + dirB;
        if (nextCol >= 4) {
          nextCol = 4;
          nextDir = -1;
        } else if (nextCol <= 0) {
          nextCol = 0;
          nextDir = 1;
        }
        setDirB(nextDir);
        return nextCol;
      });
    }, 1100);

    return () => clearInterval(timer);
  }, [step, dirA, dirB]);

  // Check collision after clouds or bee move
  useEffect(() => {
    if (step !== 2) return;

    const hitCloudA = beePos.row === 1 && beePos.col === cloudACol;
    const hitCloudB = beePos.row === 3 && beePos.col === cloudBCol;

    if (hitCloudA || hitCloudB) {
      playWrong();
      setFeedback('⚠️ Cough! Trapped in pesticide spray! resetting...');
      setBeePos({ row: 0, col: 0 });
      setHearts(h => {
        const nextVal = h - 1;
        if (nextVal <= 0) {
          setTimeout(() => setStep(3), 100);
        }
        return nextVal;
      });
    }
  }, [beePos, cloudACol, cloudBCol, step]);

  const handleCellClick = (row, col) => {
    const isAdjacent = 
      (Math.abs(row - beePos.row) === 1 && col === beePos.col) ||
      (Math.abs(col - beePos.col) === 1 && row === beePos.row);

    if (!isAdjacent) return;

    playPop();
    setBeePos({ row, col });
    setFeedback('');

    setFlowers(prev => prev.map(flower => {
      if (flower.row === row && flower.col === col && !flower.pollinated) {
        playSparkle();
        setFeedback(`🌸 Pollinated ${flower.name}!`);
        
        const updatedFlower = { ...flower, pollinated: true };
        const nextFlowers = prev.map(f => f.id === flower.id ? updatedFlower : f);
        if (nextFlowers.every(f => f.pollinated)) {
          setTimeout(() => setStep(4), 500);
        }
        return updatedFlower;
      }
      return flower;
    }));
  };

  const handleRestart = () => {
    playPop();
    setBeePos({ row: 0, col: 0 });
    setFlowers(initialFlowers);
    setHearts(3);
    setFeedback('');
    setStep(2);
  };

  const handleFinish = () => {
    playSparkle();
    onComplete(30);
  };

  return (
    <div className="game-container" style={{
      background: 'linear-gradient(to bottom, #fbcfe8, #db2777)',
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
          🐝 Bee Navigator
        </h2>
        <button className="bubble-btn" style={{ padding: '6px 14px', fontSize: '0.65rem' }} onClick={onClose}>
          Exit 🏃
        </button>
      </div>

      {/* STEP 1: Intro */}
      {step === 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px', marginTop: '30px' }}>
          <AnimalGuide
            character="bee"
            text={`Greetings, Ranger ${userName}! Buzzberry the Bee here. Chemical pesticides are patrolling back and forth across row 2 and row 4 of this garden meadow grid. Click adjacent tiles (Up, Down, Left, Right) to fly me step-by-step. Guide me to pollinate all 4 flowers in the grid while avoiding the chemical clouds!`}
            actionText="Fly Bee! 🐝"
            onAction={() => { playPop(); setStep(2); }}
          />
          <div style={{ fontSize: '6rem', animation: 'retroFloat 4s steps(4) infinite' }}>🐝🌫️🌸</div>
        </div>
      )}

      {/* STEP 2: Main Grid Game */}
      {step === 2 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '750px', gap: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', fontWeight: 'bold', fontSize: '1.25rem', color: '#fff' }}>
            <span>Pollinated: {flowers.filter(f => f.pollinated).length} / 4</span>
            <span style={{ display: 'flex', gap: '6px' }}>
              {[0, 1, 2].map(idx => (
                <div key={idx} style={{ opacity: hearts > idx ? 1 : 0.25, filter: hearts > idx ? 'none' : 'grayscale(100%)', display: 'inline-flex' }}>
                  <PixelHeartIcon size={24} />
                </div>
              ))}
            </span>
          </div>

          {/* Grid board */}
          <div style={{
            background: 'linear-gradient(to bottom, #a3e635, #4d7c0f)',
            border: '6px solid #000',
            boxShadow: '0 8px 0 rgba(0,0,0,0.3), inset -4px -4px 0 #3f6212, inset 4px 4px 0 #bef264',
            padding: '15px',
            width: '100%',
            maxWidth: '380px'
          }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '6px'
            }}>
              {Array.from({ length: GRID_SIZE }).map((_, r) => {
                return Array.from({ length: GRID_SIZE }).map((_, c) => {
                  const isBee = beePos.row === r && beePos.col === c;
                  const isCloudA = r === 1 && cloudACol === c;
                  const isCloudB = r === 3 && cloudBCol === c;

                  const flower = flowers.find(f => f.row === r && f.col === c);

                  const isAdjacent = 
                    (Math.abs(r - beePos.row) === 1 && c === beePos.col) ||
                    (Math.abs(c - beePos.col) === 1 && r === beePos.row);

                  return (
                    <button
                      key={`${r}-${c}`}
                      onClick={() => handleCellClick(r, c)}
                      disabled={!isAdjacent}
                      style={{
                        aspectRatio: '1',
                        background: isBee 
                          ? '#fef08a' 
                          : isAdjacent 
                          ? 'rgba(255,255,255,0.25)' 
                          : 'rgba(0,0,0,0.15)',
                        border: '3px solid #000',
                        cursor: isAdjacent ? 'pointer' : 'default',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.6rem',
                        transition: 'all 0.1s steps(2)',
                        padding: 0
                      }}
                    >
                      {isBee && '🐝'}
                      {!isBee && isCloudA && '🌫️'}
                      {!isBee && isCloudB && '🌫️'}
                      {!isBee && !isCloudA && !isCloudB && flower && (
                        <span style={{ filter: flower.pollinated ? 'grayscale(50%) opacity(0.7)' : 'none' }}>
                          {flower.emoji}
                        </span>
                      )}
                    </button>
                  );
                });
              })}
            </div>
          </div>

          <div style={{
            height: '35px',
            fontSize: '1.2rem',
            color: '#fff',
            fontWeight: 'bold',
            textAlign: 'center',
            marginTop: '5px'
          }}>
            {feedback || 'Click adjacent highlighted cells to navigate the bee!'}
          </div>
        </div>
      )}

      {/* STEP 3: Game Over */}
      {step === 3 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', marginTop: '40px', maxWidth: '500px' }}>
          <div style={{ fontSize: '5rem' }}>💀</div>
          <h2 style={{ color: '#fff', fontSize: '1rem' }}>Game Over!</h2>
          <p style={{ color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: '1.25rem', lineHeight: '1.3' }}>
            All hearts lost! You ran into too many chemical pesticide clouds. Let's restart our flight path and watch the patrol clouds carefully!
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
            character="bee"
            text="Bzzz! Sensational flight path! All flowers have been pollinated. By avoiding toxic sprays, we keep bees and butterflies healthy so they can grow the world's delicious fruits and chocolate. You are a true Bee Friend!"
          />

          <div style={{
            background: 'white',
            border: '5px solid #000',
            boxShadow: '0 8px 0 rgba(0,0,0,0.25), inset -4px -4px 0 #9ca3af, inset 4px 4px 0 #fff',
            padding: '20px',
            textAlign: 'center'
          }}>
            <h3 style={{ fontSize: '0.8rem', color: 'var(--color-garden)', marginBottom: '8px' }}>🐝 Bee Friend Unlocked!</h3>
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
