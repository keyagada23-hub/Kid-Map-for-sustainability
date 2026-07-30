import React, { useState } from 'react';
import { playPop, playSparkle, playWrong } from '../../utils/soundEffects';
import AnimalGuide from '../AnimalGuide';

const scheduleTasks = [
  {
    id: 1,
    time: '07:00 AM ☀️',
    title: 'Waking Up',
    question: 'You wake up and get out of bed. The bedroom lights are still on. What do you do?',
    options: [
      { text: 'Leave lights on to keep room bright 💡', isGreen: false, points: 0, feedback: 'Wasted power! Lighting rooms when empty drains fossil fuel energy plants.' },
      { text: 'Turn off lights before leaving room 📴', isGreen: true, points: 20, feedback: 'Fantastic! Saving electricity reduces smoke emissions from power generators.' }
    ]
  },
  {
    id: 2,
    time: '08:00 AM 🍳',
    title: 'Breakfast Clean-up',
    question: 'You finished your cereal. What should you do with the cardboard box packaging?',
    options: [
      { text: 'Throw it in the general trash bin 🗑️', isGreen: false, points: 0, feedback: 'Oh no! Landfills are overflowing. Paper fiber takes years to rot without air.' },
      { text: 'Flatten it and put it in the Recycle Bin ♻️', isGreen: true, points: 20, feedback: 'Perfect! Recycled cardboard can be remade into schoolbooks and clean packaging.' }
    ]
  },
  {
    id: 3,
    time: '08:15 AM 🪥',
    title: 'Brushing Teeth',
    question: 'You are brushing your teeth at the bathroom sink. How do you handle the water tap?',
    options: [
      { text: 'Turn off the tap while scrubbing 🥛', isGreen: true, points: 20, feedback: 'Superb! Sticking to this simple habit saves up to 10 liters of pure water every time!' },
      { text: 'Keep water running until finished 🚰', isGreen: false, points: 0, feedback: 'Wasted water! Clean tap water is a precious resource that requires energy to filter.' }
    ]
  },
  {
    id: 4,
    time: '08:30 AM 🏫',
    title: 'Traveling to School',
    question: 'Your school is only 15 minutes away. How should you travel there today?',
    options: [
      { text: 'Ask your parents to drive you in the petrol car 🚗', isGreen: false, points: 0, feedback: 'Exhaust pollution! Cars burn fossil fuels and release CO2, trapping heat.' },
      { text: 'Ride your bicycle or walk with friends 🚲', isGreen: true, points: 20, feedback: 'Brilliant! Zero emissions, keeps you healthy, and saves clean air.' }
    ]
  },
  {
    id: 5,
    time: '12:30 PM 🍱',
    title: 'School Lunch',
    question: 'You open your lunch bag. What should you use to pack your snacks tomorrow?',
    options: [
      { text: 'Pack them in a reusable container box 🍱', isGreen: true, points: 20, feedback: 'Super! Reusing a plastic or metal box cuts down on single-use litter!' },
      { text: 'Wrap them in single-use plastic wrap 🛍️', isGreen: false, points: 0, feedback: 'Wasted wrap! Plastic packaging wrap cannot be recycled and ends up in seas.' }
    ]
  },
  {
    id: 6,
    time: '07:30 PM 🍽️',
    title: 'Dinner Leftovers',
    question: 'You helped clear the table. Where do you throw the leftover banana peels and potato skins?',
    options: [
      { text: 'Put them in the Landfill Trash 🗑️', isGreen: false, points: 0, feedback: 'Rotting food inside plastic bags generates methane, a gas that heats the earth.' },
      { text: 'Put them in the organic Compost Pile 🪱', isGreen: true, points: 20, feedback: 'Hooray! Composting recycles food scraps into clean nutrients for garden soil.' }
    ]
  }
];

export default function EcoVillageGame({ userName, onComplete, onClose }) {
  const [step, setStep] = useState(1); // 1: Intro, 2: Chronological Scenarios, 3: Success, 4: Fail
  const [taskIdx, setTaskIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [totalScore, setTotalScore] = useState(0);

  const currentTask = scheduleTasks[taskIdx];

  const handleOptionClick = (option) => {
    if (showFeedback) return;
    setSelectedOpt(option);
    setShowFeedback(true);
    setTotalScore(s => s + option.points);

    if (option.isGreen) {
      playSparkle();
    } else {
      playWrong();
    }
  };

  const handleNext = () => {
    playPop();
    if (taskIdx < scheduleTasks.length - 1) {
      setTaskIdx(t => t + 1);
      setSelectedOpt(null);
      setShowFeedback(false);
    } else {
      // Calculate final eco percentage
      const maxScore = scheduleTasks.length * 20; // 120 points max
      const finalPercentage = Math.round((totalScore / maxScore) * 100);
      if (finalPercentage >= 80) {
        setStep(3); // pass
      } else {
        setStep(4); // fail
      }
    }
  };

  const handleRetry = () => {
    playPop();
    setTaskIdx(0);
    setSelectedOpt(null);
    setShowFeedback(false);
    setTotalScore(0);
    setStep(2);
  };

  const handleFinish = () => {
    playSparkle();
    onComplete(30);
  };

  return (
    <div className="game-container" style={{
      background: 'linear-gradient(to bottom, #ddd6fe, #7c3aed)',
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
          🏡 Eco Habits Day
        </h2>
        <button className="bubble-btn" style={{ padding: '6px 14px', fontSize: '0.65rem' }} onClick={onClose}>
          Exit 🏃
        </button>
      </div>

      {/* STEP 1: Introduction */}
      {step === 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px', marginTop: '30px' }}>
          <AnimalGuide
            character="panda"
            text={`Greetings, Ranger ${userName}! Pipo the Panda here. Let's practice daily green choices. You will go through a full day schedule: waking up, eating breakfast, traveling to school, and eating dinner. We need to choose the sustainable path! Can you get an Eco Score of 80% or higher?`}
            actionText="Start My Day! ⏰"
            onAction={() => { playPop(); setStep(2); }}
          />
          <div style={{ fontSize: '6rem', animation: 'retroFloat 4s steps(4) infinite' }}>🐼⏰🏡</div>
        </div>
      )}

      {/* STEP 2: Scenarios */}
      {step === 2 && currentTask && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '750px', gap: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', fontWeight: 'bold', fontSize: '1.25rem', color: '#fff' }}>
            <span>Task {taskIdx + 1}/{scheduleTasks.length}</span>
            <span>Clock: {currentTask.time}</span>
          </div>

          {/* Question Terminal */}
          <div style={{
            background: '#fff',
            border: '5px solid #000',
            boxShadow: 'inset -3px -3px 0 #9ca3af, inset 3px 3px 0 #fff',
            padding: '20px',
            width: '100%',
            textAlign: 'center'
          }}>
            <h4 style={{ fontSize: '0.75rem', color: 'var(--color-village)', marginBottom: '8px' }}>
              [{currentTask.title}]
            </h4>
            <p style={{ fontSize: '1.35rem', fontWeight: 'bold', lineHeight: '1.2' }}>
              {currentTask.question}
            </p>
          </div>

          {/* Options */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '15px',
            width: '100%',
            marginTop: '10px'
          }}>
            {currentTask.options.map((opt, idx) => {
              const isChosen = selectedOpt === opt;
              let borderCol = '#000';
              let bgCol = 'white';

              if (showFeedback) {
                if (opt.isGreen) {
                  borderCol = 'var(--color-forest)';
                  bgCol = 'var(--color-forest-bg)';
                } else if (isChosen) {
                  borderCol = '#ef4444';
                  bgCol = '#fff5f5';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionClick(opt)}
                  disabled={showFeedback}
                  style={{
                    backgroundColor: bgCol,
                    border: `4px solid ${borderCol}`,
                    padding: '20px 15px',
                    cursor: showFeedback ? 'default' : 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    boxShadow: isChosen ? 'none' : '0 6px 0 #000',
                    transform: isChosen ? 'translateY(6px)' : 'none',
                    fontFamily: 'inherit',
                    fontSize: '1.25rem',
                    lineHeight: '1.2'
                  }}
                >
                  <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{opt.text}</span>
                </button>
              );
            })}
          </div>

          {/* Feedback details */}
          {showFeedback && selectedOpt && (
            <div style={{
              marginTop: '15px',
              width: '100%',
              background: '#fff',
              border: '5px solid #000',
              boxShadow: '0 8px 0 rgba(0,0,0,0.2), inset -4px -4px 0 #9ca3af, inset 4px 4px 0 #fff',
              padding: '18px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
              animation: 'popIn 0.3s'
            }}>
              <span style={{ fontSize: '1.35rem', fontWeight: 'bold', color: selectedOpt.isGreen ? 'var(--color-forest)' : '#ef4444' }}>
                {selectedOpt.isGreen ? '🌟 GREEN HABIT HIT!' : '🤔 ECO IMPROVEMENT NEEDED:'}
              </span>
              <p style={{ textAlign: 'center', fontSize: '1.2rem', color: 'var(--text-light)', lineHeight: '1.2' }}>
                {selectedOpt.feedback}
              </p>
              <button
                className="bubble-btn green"
                style={{ width: '100%', marginTop: '10px' }}
                onClick={handleNext}
              >
                {taskIdx === scheduleTasks.length - 1 ? 'EVALUATE MY DAY 📝' : 'ADVANCE CLOCK ➡️'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* STEP 3: Successful Day */}
      {step === 3 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px', marginTop: '30px', maxWidth: '550px' }}>
          <AnimalGuide
            character="panda"
            text="Spectacular! You scored an impressive Eco Score of 80% or higher. Your choices saved water, preserved grid electricity, composted food, and recycled plastic and paper packaging. You are indeed a Recycling Master!"
          />

          <div style={{
            background: 'white',
            border: '5px solid #000',
            boxShadow: '0 8px 0 rgba(0,0,0,0.25), inset -4px -4px 0 #9ca3af, inset 4px 4px 0 #fff',
            padding: '20px',
            textAlign: 'center'
          }}>
            <h3 style={{ fontSize: '0.8rem', color: 'var(--color-village)', marginBottom: '8px' }}>♻️ Recycling Master Unlocked!</h3>
            <p style={{ fontWeight: 'bold', color: 'var(--text-light)', marginBottom: '15px', fontSize: '1.25rem' }}>
              Final Eco Score: {Math.round((totalScore / 120) * 100)}% (+30 Stars!)
            </p>
            <button className="bubble-btn green" onClick={handleFinish} style={{ padding: '12px 40px' }}>
              CLAIM REWARD 🌟
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Failed Day */}
      {step === 4 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '25px', marginTop: '40px', maxWidth: '550px' }}>
          <div style={{ fontSize: '4.5rem' }}>⚠️</div>
          <h2 style={{ color: '#fff', fontSize: '0.8rem' }}>Score too low!</h2>
          <p style={{ color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: '1.35rem', lineHeight: '1.3' }}>
            Your final Eco Score was only {Math.round((totalScore / 120) * 100)}%. We need at least 80% green habits to pass the village board. Let's restart our day and make better green choices!
          </p>
          <button className="bubble-btn yellow" onClick={handleRetry} style={{ padding: '12px 30px' }}>
            Restart Day 🔄
          </button>
        </div>
      )}
    </div>
  );
}
