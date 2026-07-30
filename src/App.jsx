import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import InteractiveMap from './components/InteractiveMap';
import AchievementDashboard from './components/AchievementDashboard';
import EcoGarden from './components/EcoGarden';
import Quiz from './components/Quiz';
import Navbar from './components/Navbar';
import FunFacts from './components/FunFacts';
import ProfileModal from './components/ProfileModal';

import ForestGame from './components/games/ForestGame';
import OceanGame from './components/games/OceanGame';
import EcoVillageGame from './components/games/EcoVillageGame';
import EnergyStationGame from './components/games/EnergyStationGame';
import FarmGame from './components/games/FarmGame';
import PollinatorGardenGame from './components/games/PollinatorGardenGame';

import { setSoundEnabled, isSoundEnabled, playPop, playSparkle, playTriumph } from './utils/soundEffects';

const ZONE_FLOW = ['forest', 'ocean', 'village', 'energy', 'farm', 'garden'];

const levelTitles = {
  1: 'Eco Novice 🌱',
  2: 'Green Scout 🍀',
  3: 'Forest Ranger 🌲',
  4: 'Wave Guardian 🌊',
  5: 'Sun Engineer ☀️',
  6: 'Eco Champion 🌍'
};

export default function App() {
  
  const [currentPage, setCurrentPage] = useState('landing');
  const [showAchievements, setShowAchievements] = useState(false);
  const [showGarden, setShowGarden] = useState(false);
  const [activeQuizZone, setActiveQuizZone] = useState(null);
  const [showSignInModal, setShowSignInModal] = useState(false);

  const [soundOn, setSoundOn] = useState(true);

  const [userName, setUserName] = useState('Guest Ranger');
  const [userAvatar, setUserAvatar] = useState('🦊');
 
  const [stars, setStars] = useState(0);
  const [level, setLevel] = useState(1);
  const [xp, setXp] = useState(0);
  const [showLevelUp, setShowLevelUp] = useState(false);

  const [unlockedZones, setUnlockedZones] = useState(['forest']); // forest is unlocked by default
  const [progress, setProgress] = useState({
    forest: 0,
    ocean: 0,
    village: 0,
    energy: 0,
    farm: 0,
    garden: 0
  });
  const [badges, setBadges] = useState([]);
  const [gardenItems, setGardenItems] = useState([]);
  const [foundHiddenObjects, setFoundHiddenObjects] = useState([]);

  
  useEffect(() => {
    try {
      const savedStars = localStorage.getItem('eco_stars');
      if (savedStars !== null) setStars(parseInt(savedStars, 10));

      const savedLevel = localStorage.getItem('eco_level');
      if (savedLevel !== null) setLevel(parseInt(savedLevel, 10));

      const savedXp = localStorage.getItem('eco_xp');
      if (savedXp !== null) setXp(parseInt(savedXp, 10));

      const savedName = localStorage.getItem('eco_user_name');
      if (savedName !== null) setUserName(savedName);

      const savedAvatar = localStorage.getItem('eco_user_avatar');
      if (savedAvatar !== null) setUserAvatar(savedAvatar);

      const savedZones = localStorage.getItem('eco_unlocked_zones');
      if (savedZones !== null) setUnlockedZones(JSON.parse(savedZones));

      const savedProgress = localStorage.getItem('eco_progress');
      if (savedProgress !== null) setProgress(JSON.parse(savedProgress));

      const savedBadges = localStorage.getItem('eco_badges');
      if (savedBadges !== null) setBadges(JSON.parse(savedBadges));

      const savedGarden = localStorage.getItem('eco_garden_items');
      if (savedGarden !== null) setGardenItems(JSON.parse(savedGarden));

      const savedHidden = localStorage.getItem('eco_hidden_objects');
      if (savedHidden !== null) setFoundHiddenObjects(JSON.parse(savedHidden));

      const savedSound = localStorage.getItem('eco_sound_enabled');
      if (savedSound !== null) {
        const soundVal = JSON.parse(savedSound);
        setSoundOn(soundVal);
        setSoundEnabled(soundVal);
      }
    } catch (e) {
      console.error('Failed to load saved state:', e);
    }
  }, []);

  
  useEffect(() => {
    try {
      localStorage.setItem('eco_stars', stars.toString());
      localStorage.setItem('eco_level', level.toString());
      localStorage.setItem('eco_xp', xp.toString());
      localStorage.setItem('eco_user_name', userName);
      localStorage.setItem('eco_user_avatar', userAvatar);
      localStorage.setItem('eco_unlocked_zones', JSON.stringify(unlockedZones));
      localStorage.setItem('eco_progress', JSON.stringify(progress));
      localStorage.setItem('eco_badges', JSON.stringify(badges));
      localStorage.setItem('eco_garden_items', JSON.stringify(gardenItems));
      localStorage.setItem('eco_hidden_objects', JSON.stringify(foundHiddenObjects));
    } catch (e) {
      console.error('Failed to save state:', e);
    }
  }, [stars, level, xp, userName, userAvatar, unlockedZones, progress, badges, gardenItems, foundHiddenObjects]);

  
  const toggleSound = () => {
    const newVal = !soundOn;
    setSoundOn(newVal);
    setSoundEnabled(newVal);
    localStorage.setItem('eco_sound_enabled', JSON.stringify(newVal));
    playPop();
  };

  // State Resetter
  const handleResetGame = () => {
    setStars(0);
    setLevel(1);
    setXp(0);
    setUserName('Guest Ranger');
    setUserAvatar('🦊');
    setUnlockedZones(['forest']);
    setProgress({
      forest: 0,
      ocean: 0,
      village: 0,
      energy: 0,
      farm: 0,
      garden: 0
    });
    setBadges([]);
    setGardenItems([]);
    setFoundHiddenObjects([]);
    setShowAchievements(false);
    setCurrentPage('landing');
  };

  
  const addXP = (amount) => {
    setXp(currentXp => {
      let nextXp = currentXp + amount;
      if (nextXp >= 100) {
        setLevel(currentLevel => {
          const nextLevel = currentLevel + 1;
          setTimeout(() => {
            playTriumph();
            setShowLevelUp(true);
          }, 350);
          return nextLevel;
        });
        nextXp = nextXp - 100;
      }
      return nextXp;
    });
  };

  
  const handleGameComplete = (zoneId, earnedStars) => {
    setStars(prev => prev + earnedStars);
    addXP(50); // Completing mini-game awards +50 XP
    
    
    setProgress(prev => {
      const nextProgress = { ...prev };
      nextProgress[zoneId] = Math.max(nextProgress[zoneId], 50);
      return nextProgress;
    });

    const currentIndex = ZONE_FLOW.indexOf(zoneId);
    if (currentIndex !== -1 && currentIndex < ZONE_FLOW.length - 1) {
      const nextZoneId = ZONE_FLOW[currentIndex + 1];
      setUnlockedZones(prev => {
        if (!prev.includes(nextZoneId)) {
          return [...prev, nextZoneId];
        }
        return prev;
      });
    }

    // Go back to map
    setCurrentPage('map');
  };


  const handleQuizComplete = (zoneId, quizStars) => {
    setStars(prev => prev + quizStars);
    addXP(50); // Completing quiz awards +50 XP

    // Completing the quiz maxes progress out to 100% and awards the badge
    setProgress(prev => {
      const nextProgress = { ...prev };
      nextProgress[zoneId] = 100;
      return nextProgress;
    });

    setBadges(prev => {
      if (!prev.includes(zoneId)) {
        return [...prev, zoneId];
      }
      return prev;
    });

    
    const currentIndex = ZONE_FLOW.indexOf(zoneId);
    if (currentIndex !== -1 && currentIndex < ZONE_FLOW.length - 1) {
      const nextZoneId = ZONE_FLOW[currentIndex + 1];
      setUnlockedZones(prev => {
        if (!prev.includes(nextZoneId)) {
          return [...prev, nextZoneId];
        }
        return prev;
      });
    }
    
    // Automatically reward a free tree/flower in the garden!
    const randomEmoji = ['🌳', '🌲', '🌻', '🌸', '🌹'][Math.floor(Math.random() * 5)];
    const newItem = {
      id: Date.now(),
      type: randomEmoji === '🌳' || randomEmoji === '🌲' ? 'tree' : 'flower',
      emoji: randomEmoji,
      x: Math.floor(Math.random() * 85) + 5,
      y: Math.floor(Math.random() * 35) + 50,
      scale: 0.9 + Math.random() * 0.3
    };
    setGardenItems(prev => [...prev, newItem]);
  };

  // Find hidden object callback
  const handleFindHiddenObject = (objId, objName) => {
    setFoundHiddenObjects(prev => [...prev, objId]);
    setStars(prev => prev + 5);
    addXP(15); // Finding hidden objects gives +15 XP
    alert(`🌟 Great job, Ranger ${userName}! You cleaned up a ${objName}!\n+5 Eco Stars\n+15 XP`);
  };

  // Save profile edits
  const handleSaveProfile = (name, avatar) => {
    setUserName(name);
    setUserAvatar(avatar);
    setShowSignInModal(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100%' }}>
      <button className="sound-toggle-btn" onClick={toggleSound} title="Toggle Sound">
        {soundOn ? '🔊' : '🔇'}
      </button>

      {/* Top Navbar */}
      <Navbar 
        currentPage={currentPage}
        userName={userName}
        userAvatar={userAvatar}  
        onNavigate={(page) => { playPop(); setCurrentPage(page); }}
        onOpenSignIn={() => setShowSignInModal(true)}
      />

      {/* Main Pages */}
      {currentPage === 'landing' && (
        <LandingPage 
          userName={userName} 
          onStart={() => setCurrentPage('map')} 
        />
      )}

      {currentPage === 'map' && (
        <InteractiveMap
          stars={stars}
          level={level}
          xp={xp}
          levelTitle={levelTitles[level] || 'Eco Champion 🌍'}
          unlockedZones={unlockedZones}
          foundHiddenObjects={foundHiddenObjects}
          onFindHiddenObject={handleFindHiddenObject}
          onLaunchGame={(zoneId) => setCurrentPage(`${zoneId}_game`)}
          onLaunchQuiz={(zoneId) => { playPop(); setActiveQuizZone(zoneId); }}
          onOpenGarden={() => setShowGarden(true)}
          onOpenAchievements={() => setShowAchievements(true)}
        />
      )}

      {currentPage === 'fun_facts' && (
        <FunFacts />
      )}

      {/* Render Active Mini-Game */}
      {currentPage === 'forest_game' && (
        <ForestGame
          userName={userName}
          onComplete={(earned) => handleGameComplete('forest', earned)}
          onClose={() => { playPop(); setCurrentPage('map'); }}
        />
      )}

      {currentPage === 'ocean_game' && (
        <OceanGame
          userName={userName}
          onComplete={(earned) => handleGameComplete('ocean', earned)}
          onClose={() => { playPop(); setCurrentPage('map'); }}
        />
      )}

      {currentPage === 'village_game' && (
        <EcoVillageGame
          userName={userName}
          onComplete={(earned) => handleGameComplete('village', earned)}
          onClose={() => { playPop(); setCurrentPage('map'); }}
        />
      )}

      {currentPage === 'energy_game' && (
        <EnergyStationGame
          userName={userName}
          onComplete={(earned) => handleGameComplete('energy', earned)}
          onClose={() => { playPop(); setCurrentPage('map'); }}
        />
      )}

      {currentPage === 'farm_game' && (
        <FarmGame
          userName={userName}
          onComplete={(earned) => handleGameComplete('farm', earned)}
          onClose={() => { playPop(); setCurrentPage('map'); }}
        />
      )}

      {currentPage === 'garden_game' && (
        <PollinatorGardenGame
          userName={userName}
          onComplete={(earned) => handleGameComplete('garden', earned)}
          onClose={() => { playPop(); setCurrentPage('map'); }}
        />
      )}

      {/* Modals & Overlays */}
      {showAchievements && (
        <AchievementDashboard
          stars={stars}
          progress={progress}
          badges={badges}
          onClose={() => setShowAchievements(false)}
          onReset={handleResetGame}
        />
      )}

      {showGarden && (
        <EcoGarden
          stars={stars}
          gardenItems={gardenItems}
          onAddItem={(item) => setGardenItems(prev => [...prev, item])}
          onDeductStars={(cost) => setStars(prev => prev - cost)}
          onClose={() => setShowGarden(false)}
        />
      )}

      {activeQuizZone && (
        <Quiz
          zone={activeQuizZone}
          onClose={() => setActiveQuizZone(null)}
          onComplete={(quizStars) => handleQuizComplete(activeQuizZone, quizStars)}
        />
      )}

      {/* Sign In / Profile Modal */}
      {showSignInModal && (
        <ProfileModal
          currentName={userName}
          currentAvatar={userAvatar}
          onSave={handleSaveProfile}
          onClose={() => setShowSignInModal(false)}
        />
      )}

      {/* Flashing level-up reward overlay */}
      {showLevelUp && (
        <div className="modal-overlay" style={{ zIndex: 2000 }}>
          <div 
            className="modal-content level-up-flash" 
            style={{ 
              maxWidth: '400px', 
              textAlign: 'center', 
              padding: '35px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '15px'
            }}
          >
            <h1 style={{ fontSize: '1.3rem', color: '#000', textShadow: '2px 2px 0 #fff' }} className="blink">
              ✨ LEVEL UP! ✨
            </h1>
            <div style={{ fontSize: '4.5rem', animation: 'retroFloat 2s steps(4) infinite' }}>
              🌟
            </div>
            <p style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>
              You reached Level {level}!
            </p>
            <div style={{
              background: '#fff',
              border: '4px solid #000',
              padding: '12px 20px',
              fontSize: '1.3rem',
              fontWeight: 'bold',
              boxShadow: '5px 5px 0 #000'
            }}>
              {levelTitles[level] || 'Eco Champion 🌍'}
            </div>
            <button 
              className="bubble-btn green" 
              onClick={() => { playPop(); setShowLevelUp(false); }}
              style={{ width: '100%', padding: '14px 0', fontSize: '0.8rem', marginTop: '10px' }}
            >
              KEEP GOING! 🚀
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
