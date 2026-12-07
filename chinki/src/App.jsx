import React, { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import AmbientEffects from "./components/AmbientEffects";
import CinematicIntro from "./components/CinematicIntro";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import OurStory from "./components/OurStory";
import OurMemories from "./components/OurMemories";
import LoveLetter from "./components/LoveLetter";
import OpenWhenSection from "./components/OpenWhenSection";
import SecretSurprise from "./components/SecretSurprise";
import FinalSection from "./components/FinalSection";
import SpecialSongBar from "./components/SpecialSongBar";
import { loveStoryConfig } from "./config/loveStoryConfig";
import { useRomanticAudio } from "./hooks/useRomanticAudio";

export default function App() {
  const [entered, setEntered] = useState(false);
  const [petalsPaused, setPetalsPaused] = useState(false);
  const music = useRomanticAudio();

  useEffect(() => {
    document.title = loveStoryConfig.couple.websiteTitle;
  }, []);

  const handleOpenSurprise = () => {
    setEntered(true);
    // Start the special song ONLY after explicit visitor click interaction
    music.startAfterInteraction();
  };

  return (
    <MotionConfig reducedMotion="user">
      <AmbientEffects paused={petalsPaused} />

      <AnimatePresence mode="wait">
        {!entered && <CinematicIntro key="intro-curtain" onEnter={handleOpenSurprise} />}
      </AnimatePresence>

      {entered && (
        <motion.div
          className="experience-shell"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <Navbar
            isMusicPlaying={music.isPlaying}
            onToggleMusic={music.togglePlay}
            petalsPaused={petalsPaused}
            onTogglePetals={() => setPetalsPaused((prev) => !prev)}
          />

          <main>
            <HeroSection />
            <OurStory />
            <OurMemories />
            <LoveLetter />
            <OpenWhenSection />
            <SecretSurprise />
          </main>

          <FinalSection />
          <SpecialSongBar music={music} />
        </motion.div>
      )}
    </MotionConfig>
  );
}
