import React, { useState, useEffect } from 'react';
import { playPop, playSparkle, playWrong } from '../../utils/soundEffects';
import AnimalGuide from '../AnimalGuide';

const SEEDS = [
  { id: 'carrot', name: 'Carrot 🥕', emoji: '🥕', seed: '🌱', mature: '🥕' },
  { id: 'tomato', name: 'Tomato 🍅', emoji: '🍅', seed: '🌱', mature: '🍅' },
  { id: 'lettuce', name: 'Lettuce 🥬', emoji: '🥬', seed: '🌱', mature: '🥬' }
];

export default function FarmGame({ userName, onComplete, onClose }) {
  const [step, setStep] = useState(1); // 1: Intro, 2: Simulator, 3: Complete
  const [beds, setBeds] = useState([
    { id: 0, crop: null, stage: 'empty', water: 100, weed: false, progress: 0 },
    { id: 1, crop: null, stage: 'empty', water: 100, weed: false, progress: 0 },
    { id: 2, crop: null, stage: 'empty', water: 100, weed: false, progress: 0 }
  ]);
  const [activePlantIdx, setActivePlantIdx] = useState(null);
  const [basket, setBasket] = useState([]);
  const [feedback, setFeedback] = useState('');

  // Simulator Game Loop: ticking water levels, growing weeds, advancing growth
  useEffect(() => {
    if (step !== 2) return;

    const timer = setInterval(() => {
      setBeds(prev => prev.map(bed => {
        if (bed.stage === 'empty') return bed;
        if (bed.stage === 'harvested') return bed;

        // 1. Water depletes
        const nextWater = Math.max(bed.water - 8, 0);

        // 2. Weeds randomly sprout (10% chance if no weed already)
        let hasWeed = bed.weed;
        if (!hasWeed && Math.random() < 0.08) {
          hasWeed = true;
        }

        // 3. Growth progress advances if hydrated and weed-free
        let nextProgress = bed.progress;
        let nextStage = bed.stage;

        if (nextWater > 0 && !hasWeed) {
          nextProgress = Math.min(bed.progress + 10, 100);
          if (nextProgress >= 100) {
            nextStage = 'mature';
          } else if (nextProgress >= 40) {
            nextStage = 'sprout';
          }
        }

        // If water hits 0, plant starts drying (progress does not increase)
        if (nextWater === 0 && nextStage !== 'mature') {
          nextStage = 'dry';
        }

        return {
          ...bed,
          water: nextWater,
          weed: hasWeed,
          progress: nextProgress,
          stage: nextStage
        };
      }));
    }, 1200);

    return () => clearInterval(timer);
  }, [step]);

  const handleOpenPlanting = (idx) => {
    playPop();
    setActivePlantIdx(idx);
  };

  const handlePlant = (seed) => {
    if (activePlantIdx === null) return;
    playPop();
    setBeds(prev => prev.map((bed, idx) => {
      if (idx !== activePlantIdx) return bed;
      return {
        ...bed,
        crop: seed,
        stage: 'seed',
        water: 100,
        weed: false,
        progress: 0
      };
    }));
    setActivePlantIdx(null);
  };

  const handleWater = (idx) => {
    playPop();
    setBeds(prev => prev.map((bed, bIdx) => {
      if (bIdx !== idx) return bed;
      let nextStage = bed.stage;
      if (bed.stage === 'dry') nextStage = 'seed';
      return {
        ...bed,
        water: 100,
        stage: nextStage
      };
    }));
    setFeedback('💧 Watered crop!');
  };

  const handleWeed = (idx) => {
    playSparkle();
    setBeds(prev => prev.map((bed, bIdx) => {
      if (bIdx !== idx) return bed;
      return { ...bed, weed: false };
    }));
    setFeedback('✂️ Cleared weeds!');
  };

  const handleHarvest = (idx) => {
    const bed = beds[idx];
    if (bed.stage !== 'mature') return;
    playSparkle();
    setBasket(b => [...b, bed.crop.emoji]);
    setBeds(prev => prev.map((b, bIdx) => {
      if (bIdx !== idx) return b;
      return {
        ...b,
        crop: null,
        stage: 'empty',
        water: 100,
        weed: false,
        progress: 0
      };
    }));
    setFeedback(`🧺 Harvested organic ${bed.crop.name}!`);
  };

  const isBasketFull = basket.length >= 6; // Goal: Harvest 6 vegetables

  const handleFinish = () => {
    playSparkle();
    onComplete(30);
  };

  return (
    <div className="game-container" style={{
      background: 'linear-gradient(to bottom, #ffedd5, #ea580c)',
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
          🌾 Farm Simulator
        </h2>
        <button className="bubble-btn" style={{ padding: '6px 14px', fontSize: '0.65rem' }} onClick={onClose}>
          Exit 🏃
        </button>
      </div>

      {/* STEP 1: Intro */}
      {step === 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px', marginTop: '30px' }}>
          <AnimalGuide
            character="pig"
            text={`Oink! Ranger ${userName}! Barnaby the Pig here. Crops dry out over time and weeds sprout, freezing their growth. Water crops to keep them hydrated, clear weeds immediately, and grow 6 total organic veggies for our wooden basket!`}
            actionText="Start Farming! 🚜"
            onAction={() => { playPop(); setStep(2); }}
          />
          <div style={{ fontSize: '6rem', animation: 'retroFloat 4s steps(4) infinite' }}>🐷🚜🌽</div>
        </div>
      )}

      {/* STEP 2: Main Simulator */}
      {step === 2 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '780px', gap: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', fontWeight: 'bold', fontSize: '1.25rem', color: '#fff' }}>
            <span>Basket Harvest: {basket.length} / 6 veggies</span>
            <span style={{ color: 'var(--color-energy-light)' }}>Goal: 6 Harvests</span>
          </div>

          {/* Farm Canvas */}
          <div style={{
            background: '#ffedd5',
            border: '6px solid #000',
            boxShadow: 'inset -4px -4px 0 #963b0a, inset 4px 4px 0 #ffedd5',
            padding: '20px',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: '15px'
          }}>
            {/* The Soil Beds */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
              {beds.map((bed, idx) => {
                let cropEmoji = '🟤';
                let actionText = 'PLANT';
                let bedBg = '#78350f'; // brown soil

                if (bed.stage === 'seed') {
                  cropEmoji = '🌱';
                  actionText = 'WATER';
                } else if (bed.stage === 'sprout') {
                  cropEmoji = '🌿';
                  actionText = 'WATER';
                } else if (bed.stage === 'mature') {
                  cropEmoji = bed.crop.mature;
                  actionText = 'HARVEST';
                  bedBg = '#451a03'; // dark rich composted soil
                } else if (bed.stage === 'dry') {
                  cropEmoji = '🥀';
                  actionText = 'WATER';
                  bedBg = '#92400e'; // dry clay soil
                }

                if (bed.weed) {
                  actionText = 'WEED';
                }

                return (
                  <div
                    key={bed.id}
                    style={{
                      border: '4px solid #000',
                      background: bedBg,
                      borderRadius: '8px',
                      padding: '12px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '8px',
                      boxShadow: '0 4px 0 #000',
                      color: '#fff',
                      position: 'relative'
                    }}
                  >
                    {/* Weeds overlay */}
                    {bed.weed && (
                      <span style={{
                        position: 'absolute',
                        top: '5px',
                        right: '5px',
                        fontSize: '1.2rem',
                        animation: 'retroFloat 2s steps(3) infinite'
                      }}>
                        🌿
                      </span>
                    )}

                    <span style={{ fontSize: '3rem', height: '65px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {cropEmoji}
                    </span>

                    {/* Crop Label */}
                    <span style={{ fontSize: '1.15rem', fontWeight: 'bold' }}>
                      {bed.crop ? bed.crop.name : 'Empty Bed'}
                    </span>

                    {/* Progress Indicator */}
                    {bed.crop && (
                      <div style={{ width: '100%' }}>
                        {/* Moisture Bar */}
                        <div style={{
                          height: '8px',
                          background: '#fff',
                          border: '2px solid #000',
                          marginBottom: '4px',
                          overflow: 'hidden'
                        }}>
                          <div style={{
                            width: `${bed.water}%`,
                            height: '100%',
                            background: bed.water < 30 ? '#ef4444' : 'var(--color-ocean-light)'
                          }} />
                        </div>
                        {/* Growth Bar */}
                        <div style={{
                          height: '8px',
                          background: '#fff',
                          border: '2px solid #000',
                          overflow: 'hidden'
                        }}>
                          <div style={{
                            width: `${bed.progress}%`,
                            height: '100%',
                            background: '#22c55e'
                          }} />
                        </div>
                      </div>
                    )}

                    {/* Action buttons */}
                    <div style={{ width: '100%', marginTop: '5px' }}>
                      {bed.stage === 'empty' ? (
                        <button
                          className="bubble-btn green"
                          style={{ width: '100%', padding: '4px 0', fontSize: '0.65rem' }}
                          onClick={() => handleOpenPlanting(idx)}
                        >
                          PLANT
                        </button>
                      ) : bed.weed ? (
                        <button
                          className="bubble-btn yellow"
                          style={{ width: '100%', padding: '4px 0', fontSize: '0.65rem' }}
                          onClick={() => handleWeed(idx)}
                        >
                          PULL WEEDS
                        </button>
                      ) : bed.stage === 'mature' ? (
                        <button
                          className="bubble-btn green"
                          style={{ width: '100%', padding: '4px 0', fontSize: '0.65rem' }}
                          onClick={() => handleHarvest(idx)}
                        >
                          HARVEST
                        </button>
                      ) : (
                        <button
                          className="bubble-btn blue"
                          style={{ width: '100%', padding: '4px 0', fontSize: '0.65rem' }}
                          onClick={() => handleWater(idx)}
                        >
                          WATER
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Seed selection popup overlay */}
            {activePlantIdx !== null && (
              <div style={{
                background: '#fef3c7',
                border: '4px solid #000',
                padding: '12px',
                textAlign: 'center',
                animation: 'popIn 0.15s'
              }}>
                <h4 style={{ fontSize: '0.75rem', marginBottom: '8px' }}>Select seed:</h4>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
                  {SEEDS.map(seed => (
                    <button
                      key={seed.id}
                      className="bubble-btn green"
                      style={{ padding: '6px 12px', fontSize: '0.7rem' }}
                      onClick={() => handlePlant(seed)}
                    >
                      {seed.name}
                    </button>
                  ))}
                  <button
                    className="bubble-btn"
                    style={{ padding: '6px 12px', fontSize: '0.7rem' }}
                    onClick={() => setActivePlantIdx(null)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Harvest Display */}
            <div style={{
              borderTop: '4px solid #000',
              paddingTop: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontWeight: 'bold',
              fontSize: '1.25rem'
            }}>
              <span>🧺 BASKET HARVEST:</span>
              <div style={{
                display: 'flex',
                gap: '6px',
                background: '#fff',
                border: '3px solid #000',
                padding: '4px 12px',
                minWidth: '120px',
                height: '40px',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.4rem'
              }}>
                {basket.length === 0 ? 'Empty' : basket.join(' ')}
              </div>
            </div>
          </div>

          {/* Feedback & Continue */}
          <div style={{
            height: '35px',
            fontSize: '1.2rem',
            color: '#fff',
            fontWeight: 'bold',
            textAlign: 'center'
          }}>
            {feedback || 'Tend crops, keep them hydrated, and weed them!'}
          </div>

          <div style={{ marginTop: '10px' }}>
            {isBasketFull ? (
              <button className="bubble-btn green" onClick={() => { playSparkle(); setStep(3); }} style={{ padding: '14px 40px', fontSize: '1.1rem' }}>
                Deliver Veggies! 🏆
              </button>
            ) : (
              <div style={{
                color: 'white',
                background: 'rgba(0,0,0,0.3)',
                padding: '6px 20px',
                border: '3px solid #000',
                fontSize: '1.2rem'
              }}>
                Harvest {6 - basket.length} more veggies to finish!
              </div>
            )}
          </div>
        </div>
      )}

      {/* STEP 3: Complete */}
      {step === 3 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px', marginTop: '30px', maxWidth: '550px' }}>
          <AnimalGuide
            character="pig"
            text="Fabulous farming! Our basket is full of crisp, organic vegetables. Managing weeds manually and monitoring soil water saves the soil biome from pesticide poisoning. You are a certified Eco Farmer!"
          />

          <div style={{
            background: 'white',
            border: '5px solid #000',
            boxShadow: '0 8px 0 rgba(0,0,0,0.25), inset -4px -4px 0 #9ca3af, inset 4px 4px 0 #fff',
            padding: '20px',
            textAlign: 'center'
          }}>
            <h3 style={{ fontSize: '0.8rem', color: 'var(--color-farm-light)', marginBottom: '8px' }}>🌾 Eco Farmer Badge Unlocked!</h3>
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
