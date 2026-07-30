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

const factsData = [
  {
    id: 'forest',
    title: 'Forests 🌳',
    icon: <PixelForestIcon size={44} />,
    color: 'var(--color-forest-bg)',
    borderColor: 'var(--color-forest)',
    question: 'How much oxygen does one tree make?',
    answer: 'One healthy tree produces enough oxygen in a single day to support four people breathing! Planting trees is like installing natural oxygen factories! 🌲'
  },
  {
    id: 'ocean',
    title: 'Oceans 🌊',
    icon: <PixelOceanIcon size={44} />,
    color: 'var(--color-ocean-bg)',
    borderColor: 'var(--color-ocean)',
    question: 'How busy are coral reefs?',
    answer: 'Reefs are the busy cities of the sea! Even though they cover less than 1% of the ocean floor, they are home to more than 25% of all marine creatures! 🐠'
  },
  {
    id: 'energy',
    title: 'Wind Energy 🌬️',
    icon: <PixelEnergyIcon size={44} />,
    color: 'var(--color-energy-bg)',
    borderColor: 'var(--color-energy)',
    question: 'How powerful is a wind turbine?',
    answer: 'A single modern wind turbine can generate enough clean electricity to power over 1,500 homes for a whole year! That is a lot of spins! ⚡'
  },
  {
    id: 'recycling',
    title: 'Recycling ♻️',
    icon: <PixelVillageIcon size={44} />,
    color: 'var(--color-village-bg)',
    borderColor: 'var(--color-village)',
    question: 'How much energy does recycling save?',
    answer: 'Recycling just one aluminum soda can saves enough electricity to run a television screen for three hours! Put those cans in the recycling bin! 📺'
  },
  {
    id: 'bees',
    title: 'Bees 🐝',
    icon: <PixelGardenIcon size={44} />,
    color: 'var(--color-garden-bg)',
    borderColor: 'var(--color-garden)',
    question: 'Why are bees so important?',
    answer: 'Bees have 5 eyes! They help grow one-third of all the food humans eat by carrying pollen between flowers. Save the bees, save our food! 🍯'
  },
  {
    id: 'water',
    title: 'Fresh Water 💧',
    icon: <PixelFarmIcon size={44} />,
    color: 'var(--color-farm-bg)',
    borderColor: 'var(--color-farm)',
    question: 'How much water is safe to drink?',
    answer: 'Only 1% of all water on Earth is fresh and safe for drinking. The other 99% is either salty ocean water or locked in frozen glaciers! Use water wisely. 🚰'
  }
];

export default function FunFacts() {
  const [flippedCards, setFlippedCards] = useState([]);

  const handleCardClick = (id) => {
    if (flippedCards.includes(id)) {
      playPop();
      setFlippedCards(flippedCards.filter(cId => cId !== id));
    } else {
      playSparkle();
      setFlippedCards([...flippedCards, id]);
    }
  };

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      minHeight: 'calc(100vh - 65px)',
      background: 'linear-gradient(to bottom, #fbcfe8 0%, #db2777 100%)',
      padding: '30px 20px',
      border: '8px solid #000',
      borderTop: 'none'
    }}>
      <div style={{
        maxWidth: '850px',
        width: '100%',
        textAlign: 'center',
        zIndex: 10
      }}>
        {/* Animated Title */}
        <h1 style={{
          fontSize: '1.6rem',
          color: '#facc15',
          textShadow: `
            -3px -3px 0 #000,  
             3px -3px 0 #000,  
            -3px  3px 0 #000,  
             3px  3px 0 #000,  
             0px  6px 0 #000
          `,
          marginBottom: '10px'
        }} className="anim-pixel-wiggle">
          📚 Eco Fun Facts!
        </h1>
        <p style={{
          fontSize: '1.35rem',
          color: '#fff',
          fontWeight: 'bold',
          textShadow: '2px 2px 0 #000',
          marginBottom: '30px'
        }}>
          Click any mystery card to reveal the sustainability secret! ✦
        </p>

        {/* Facts Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
          marginTop: '10px'
        }}>
          {factsData.map((card) => {
            const isFlipped = flippedCards.includes(card.id);

            return (
              <div
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                style={{
                  border: '5px solid #000',
                  boxShadow: isFlipped ? '2px 2px 0 #000' : '6px 6px 0 #000',
                  transform: isFlipped ? 'translate(4px, 4px)' : 'none',
                  minHeight: '230px',
                  background: card.color,
                  cursor: 'pointer',
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '12px',
                  transition: 'all 0.15s steps(2)'
                }}
                className="hover-grow"
              >
                {/* Front Side */}
                {!isFlipped ? (
                  <>
                    <span style={{ 
                      background: '#fff', 
                      border: '3px solid #000', 
                      width: '60px', 
                      height: '60px', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center' 
                    }}>
                      {card.icon}
                    </span>
                    <h3 style={{ fontSize: '0.8rem', color: card.borderColor }}>
                      {card.title}
                    </h3>
                    <p style={{ 
                      fontSize: '1.25rem', 
                      fontWeight: 'bold',
                      color: 'var(--text-dark)', 
                      lineHeight: '1.2' 
                    }}>
                      "{card.question}"
                    </p>
                    <span style={{ 
                      fontSize: '0.9rem', 
                      fontFamily: 'var(--font-pixel-heading)', 
                      color: 'var(--text-light)',
                      marginTop: '10px',
                      textDecoration: 'underline'
                    }}>
                      [Click to Reveal]
                    </span>
                  </>
                ) : (
                  /* Back Side */
                  <>
                    <h3 style={{ fontSize: '0.65rem', color: card.borderColor, borderBottom: '3px solid #000', paddingBottom: '3px', width: '100%' }}>
                      💡 FACT UNLOCKED!
                    </h3>
                    <p style={{ 
                      fontSize: '1.2rem', 
                      color: 'var(--text-dark)', 
                      lineHeight: '1.25',
                      textAlign: 'left',
                      fontWeight: 'bold'
                    }}>
                      {card.answer}
                    </p>
                    <span style={{ 
                      fontSize: '0.9rem', 
                      fontFamily: 'var(--font-pixel-heading)', 
                      color: 'var(--text-light)',
                      marginTop: '5px'
                    }}>
                      [Click to Close]
                    </span>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
