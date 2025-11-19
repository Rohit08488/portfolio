import './App.css'
import { useState, useEffect } from 'react';
import CosmicProjects from './pages/CosmicProjects'
import CosmicSkills from './pages/CosmicSkills'
import CosmicHeader from './pages/Header'
import IntroductionSection from './pages/Home'
import CosmicContact from './pages/CosmicContact';

function App() {
  const [stars, setStars] = useState([]);

  // Generate stars once for entire page
  useEffect(() => {
    const generatedStars = Array.from({ length: 50 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.5 + 0.3,
      duration: Math.random() * 2 + 1.5,
    }));
    setStars(generatedStars);
  }, []);

  return (
    <div className="bg-gradient-to-br from-[#0A1428] via-[#0D1F3C] to-[#0A1428] min-h-screen relative">
      {/* Starfield Background - Fixed across entire page */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full animate-pulse"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              animationDuration: `${star.duration}s`,
              willChange: 'opacity',
            }}
          />
        ))}
      </div>

      {/* Nebula Glows - Fixed background effects */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-[#1E90FF] rounded-full mix-blend-screen blur-3xl opacity-15 pointer-events-none will-change-transform" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-[#4169E1] rounded-full mix-blend-screen blur-3xl opacity-15 pointer-events-none will-change-transform" />

      {/* Content - All sections */}
      <div className="relative z-10">
        <CosmicHeader />
        <IntroductionSection />
        <CosmicSkills />
        <CosmicProjects />
        <CosmicContact/>
      </div>
    </div>
  )
}

export default App