import React, { useState } from 'react';
import { playPop, playSparkle, playWrong } from '../utils/soundEffects';

const quizData = {
  forest: {
    title: '🌳 Forest Quiz',
    color: 'var(--color-forest)',
    questions: [
      {
        question: 'Why are trees important for our planet?',
        options: [
          'They take up too much space',
          'They make clean oxygen for us to breathe! 💨',
          'They block the sunlight'
        ],
        answer: 1,
        explanation: 'Trees act like the lungs of the Earth! They breathe in carbon dioxide and breathe out clean oxygen for us.'
      },
      {
        question: 'What should we do with fallen leaves in the forest?',
        options: [
          'Leave them to decompose and feed the soil! 🍂',
          'Sweep them up and burn them in a fire',
          'Pack them into plastic trash bags'
        ],
        answer: 0,
        explanation: 'Fallen leaves rot naturally and turn into rich nutrients that feed the soil and help new plants grow.'
      },
      {
        question: 'Which animal makes its nest inside hollow tree trunks?',
        options: [
          'A dolphin',
          'A cow',
          'A friendly squirrel! 🐿️'
        ],
        answer: 2,
        explanation: 'Squirrels, owls, and woodpeckers use hollow tree trunks to make safe, warm nests!'
      }
    ]
  },
  ocean: {
    title: '🌊 Ocean Quiz',
    color: 'var(--color-ocean)',
    questions: [
      {
        question: 'How long does a plastic bottle take to decompose in the sea?',
        options: [
          'Only 1 year',
          'About 10 years',
          'Over 400 years! 😮'
        ],
        answer: 2,
        explanation: 'Plastic never really disappears! It just breaks into tiny toxic microplastics over hundreds of years.'
      },
      {
        question: 'Why is plastic trash dangerous for sea turtles?',
        options: [
          'Turtles mistake plastic bags for yummy jellyfish! 🐢',
          'It makes the ocean water too warm',
          'Turtles try to build houses with it'
        ],
        answer: 0,
        explanation: 'Floating plastic bags look exactly like jellyfish, which is a turtle\'s favorite food. Eating plastic makes them very sick.'
      },
      {
        question: 'What is the best way to keep the ocean clean?',
        options: [
          'Throw trash on the beach and let the waves carry it',
          'Use reusable water bottles and recycle rubbish! ♻️',
          'Leave water running when brushing teeth'
        ],
        answer: 1,
        explanation: 'Using reusable bottles means less plastic trash is made, keeping it out of the sea!'
      }
    ]
  },
  village: {
    title: '🏡 Eco Village Quiz',
    color: 'var(--color-village)',
    questions: [
      {
        question: 'Which is the greenest way to travel to a school nearby?',
        options: [
          'Taking a petrol-powered car',
          'Riding a bicycle or walking! 🚲',
          'Riding a jet plane'
        ],
        answer: 1,
        explanation: 'Bikes and walking do not burn fossil fuels or produce smoke, keeping the air clean and fresh!'
      },
      {
        question: 'What does composting mean?',
        options: [
          'Throwing apple cores and banana peels into a bin to turn into rich soil! 🍌',
          'Burning all of our waste in the backyard',
          'Throwing glass bottles into the river'
        ],
        answer: 0,
        explanation: 'Composting recycles food scraps into natural fertilizer that makes garden soil super healthy!'
      },
      {
        question: 'Why should we turn off lights when we leave a room?',
        options: [
          'To save electricity and fuel! 💡',
          'To make the room look scary',
          'Because lightbulbs like to take naps'
        ],
        answer: 0,
        explanation: 'Most electricity comes from power plants that burn fossil fuels. Saving energy reduces pollution!'
      }
    ]
  },
  energy: {
    title: '☀️ Energy Station Quiz',
    color: 'var(--color-energy)',
    questions: [
      {
        question: 'What makes energy "renewable"?',
        options: [
          'It comes from coal that we dig up',
          'It is energy that never runs out, like wind and sunlight! 🌬️☀️',
          'It is stored in throwaway batteries'
        ],
        answer: 1,
        explanation: 'Renewable energy comes from natural sources that constantly replenish themselves, like the sun, wind, and water!'
      },
      {
        question: 'How do wind turbines make electricity?',
        options: [
          'The wind spins their giant blades, turning a generator! 🌀',
          'They burn leaves to make heat',
          'They collect static electricity from rain clouds'
        ],
        answer: 0,
        explanation: 'When wind blows, it turns the turbine blades, which spins an internal shaft that generates electricity.'
      },
      {
        question: 'Which of these is a clean energy source?',
        options: [
          'Burning coal and oil',
          'Solar panels! ☀️',
          'Gasoline generators'
        ],
        answer: 1,
        explanation: 'Solar panels turn sunlight directly into electricity without producing any smoke or greenhouse gases!'
      }
    ]
  },
  farm: {
    title: '🌾 Sustainable Farm Quiz',
    color: 'var(--color-farm)',
    questions: [
      {
        question: 'What is organic farming?',
        options: [
          'Growing crops using natural methods without chemical sprays! 🥦',
          'Growing plastic plants in greenhouses',
          'Farming using helper robots instead of soil'
        ],
        answer: 0,
        explanation: 'Organic farming uses natural compost and beneficial insects instead of artificial chemical sprays to protect crops.'
      },
      {
        question: 'Why is rainwater harvesting good for a farm?',
        options: [
          'It floods the field so we can swim',
          'It saves clean drinking water by collecting rain for crops! 🌧️',
          'It keeps the farmer\'s clothes muddy'
        ],
        answer: 1,
        explanation: 'Rainwater is free and rich in natural nutrients that plants love. Storing it saves tap water!'
      },
      {
        question: 'How do earthworms help farmers?',
        options: [
          'They eat the plants before harvest',
          'They tunnel through soil, making it loose, airy, and healthy! 🪱',
          'They build nests in tree branches'
        ],
        answer: 1,
        explanation: 'Worms are nature\'s tillers! They aerate the soil and their waste forms nutrient-rich humus for crops.'
      }
    ]
  },
  garden: {
    title: '🐝 Pollinator Garden Quiz',
    color: 'var(--color-garden)',
    questions: [
      {
        question: 'Why are bees so important for our food?',
        options: [
          'They make loud buzzing noises',
          'They pollinate plants so they can grow fruits, vegetables, and seeds! 🍓',
          'They sting pesky insects'
        ],
        answer: 1,
        explanation: 'Bees carry pollen from flower to flower. Without pollination, we wouldn\'t have apples, berries, or chocolate!'
      },
      {
        question: 'What is a pesticide?',
        options: [
          'A special fertilizer for roses',
          'A chemical spray that kills insects, but can also harm bees! ⚠️',
          'A type of insect cage'
        ],
        answer: 1,
        explanation: 'Pesticides are meant to kill crop-eating bugs, but they often poison friendly pollinators like bees and butterflies.'
      },
      {
        question: 'How can you help pollinators in your backyard?',
        options: [
          'Plant colorful native flowers that bloom at different times! 🌸',
          'Mow the lawn every single day',
          'Cover the soil in plastic sheets'
        ],
        answer: 0,
        explanation: 'Flowers provide sweet nectar and pollen which are the main food source for bees and butterflies!'
      }
    ]
  }
};

export default function Quiz({ zone, onClose, onComplete }) {
  const data = quizData[zone];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showSummary, setShowSummary] = useState(false);

  if (!data) return null;

  const currentQuestion = data.questions[currentIdx];

  const handleOptionClick = (optionIdx) => {
    if (answered) return;
    setSelectedOption(optionIdx);
    setAnswered(true);

    const isCorrect = optionIdx === currentQuestion.answer;
    if (isCorrect) {
      playSparkle();
      setScore(s => s + 1);
    } else {
      playWrong();
    }
  };

  const handleNext = () => {
    playPop();
    if (currentIdx < data.questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOption(null);
      setAnswered(false);
    } else {
      setShowSummary(true);
      const rewardStars = score === data.questions.length ? 30 : score * 10;
      onComplete(rewardStars);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ border: '8px solid #000', outline: 'none' }}>
        <button className="modal-close-btn" onClick={() => { playPop(); onClose(); }}>×</button>

        {!showSummary ? (
          <div>
            <h2 className="quiz-title" style={{ color: data.color, fontSize: '0.8rem' }}>{data.title}</h2>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '1.25rem', fontWeight: 'bold' }}>
              <span>Question {currentIdx + 1}/{data.questions.length}</span>
              <span>Score: {score}/{currentIdx}</span>
            </div>

            <div className="quiz-question-box">
              {currentQuestion.question}
            </div>

            <div className="quiz-options-list">
              {currentQuestion.options.map((option, idx) => {
                let btnClass = 'quiz-option-btn';
                if (answered) {
                  if (idx === currentQuestion.answer) {
                    btnClass += ' correct';
                  } else if (idx === selectedOption) {
                    btnClass += ' incorrect';
                  }
                }

                return (
                  <button
                    key={idx}
                    className={btnClass}
                    onClick={() => handleOptionClick(idx)}
                    disabled={answered}
                  >
                    {idx + 1}. {option}
                  </button>
                );
              })}
            </div>

            {answered && (
              <div className={`quiz-feedback-box ${selectedOption === currentQuestion.answer ? 'correct' : 'incorrect'}`} style={{ border: '4px solid #000' }}>
                <p style={{ marginBottom: '6px', fontSize: '1.4rem', fontWeight: 'bold', color: selectedOption === currentQuestion.answer ? 'var(--color-forest)' : '#dc2626' }}>
                  {selectedOption === currentQuestion.answer ? '🌟 CORRECT!' : '🤔 INCORRECT:'}
                </p>
                <p style={{ fontSize: '1.25rem', lineHeight: '1.2' }}>
                  {currentQuestion.explanation}
                </p>
                <button
                  className="bubble-btn green"
                  style={{ marginTop: '15px', width: '100%' }}
                  onClick={handleNext}
                >
                  {currentIdx === data.questions.length - 1 ? 'SEE RESULTS 🏆' : 'NEXT QUESTION ➡️'}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '15px 0' }}>
            <h2 style={{ fontSize: '1rem', color: data.color, marginBottom: '15px' }}>Quiz Complete! 🏆</h2>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '20px 0' }}>
              You answered {score}/{data.questions.length} correctly!
            </p>

            <div style={{ 
              background: '#f3f4f6', 
              border: '4px solid #000', 
              padding: '20px',
              margin: '20px 0',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '10px'
            }}>
              <span style={{ fontSize: '2.5rem' }}>
                {score === 3 ? '⭐⭐⭐' : '⭐'}
              </span>
              <span style={{ fontSize: '1.4rem', fontWeight: 'bold', color: 'var(--color-energy)' }}>
                +{score === 3 ? 30 : score * 10} ECO STARS EARNED!
              </span>
            </div>

            <button
              className="bubble-btn green"
              onClick={() => { playPop(); onClose(); }}
              style={{ padding: '12px 30px', fontSize: '0.85rem' }}
            >
              Continue 🌍
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
