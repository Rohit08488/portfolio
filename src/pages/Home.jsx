import { useState, useEffect } from 'react';
import { ArrowRight, Rocket } from 'lucide-react';
import Switch from './download'

export default function CosmicPortfolio() {
  const fullName = 'Rohit Kumar';
  const words = ['MERN Developer', 'Code Architect', 'Digital Pioneer'];

  const [displayText, setDisplayText] = useState('');
  const [displayWord, setDisplayWord] = useState('');
  const [currentWord, setCurrentWord] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter for name
  useEffect(() => {
    let index = 0;
    const animate = () => {
      if (index <= fullName.length) {
        setDisplayText(fullName.substring(0, index));
        index++;
        requestAnimationFrame(animate);
      }
    };
    animate();
  }, []);

  // Typewriter for rotating words
  useEffect(() => {
    const current = words[currentWord];
    let timeout;

    if (!isDeleting && displayWord === current) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayWord === '') {
      setIsDeleting(false);
      setCurrentWord((prev) => (prev + 1) % words.length);
    } else {
      timeout = setTimeout(() => {
        setDisplayWord((prev) =>
          isDeleting ? current.substring(0, prev.length - 1) : current.substring(0, prev.length + 1)
        );
      }, isDeleting ? 50 : 100);
    }

    return () => clearTimeout(timeout);
  }, [displayWord, isDeleting, currentWord]);

  return (
    <section id="intro" className="min-h-screen flex items-center justify-center px-4 py-20 relative">
      {/* Content */}
      <div className="relative z-10 max-w-4xl w-full space-y-8 animate-fadeInUp">
        <h1 className="text-7xl md:text-8xl font-bold text-white font-audiowide glowing-text">
          {displayText}
        </h1>
        <p className="text-2xl md:text-3xl font-bold font-orbitron text-white">
          <span className="text-[#1E90FF]">{'< '}</span>
          {displayWord}
          <span className="text-[#4169E1]">{' />'}</span>
          <span className="animate-pulse text-[#1E90FF] ml-2">_</span>
        </p>

        <div className="w-32 h-1 bg-gradient-to-r from-[#1E90FF] to-[#4169E1]" />

        <div className="text-gray-300 space-y-4 text-lg leading-relaxed">
          <p>
            I'm <span className="text-[#1E90FF] font-bold">Rohit Kumar</span>, a Full-Stack Developer
            navigating the digital cosmos. I architect immersive web experiences with MongoDB, Express.js,
            React, and Node.js.
          </p>
          <p>
            I specialize in responsive UIs, scalable backends, and cutting-edge tech. I turn complex
            challenges into elegant, high-performance solutions.
          </p>
          <p>
            From e-commerce to real-time apps, I bring your vision to life with precision and creativity.
            Let's launch your next project into the digital stratosphere.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 pt-8 z-10 relative">
          <button className="neon-button primary px-8 py-4 rounded-lg flex items-center gap-2 group font-semibold text-white" onClick={() => {
            const section = document.getElementById('projects');
            if (section) {
              section.scrollIntoView({ behavior: 'smooth' });
            }
          }}>
            <Rocket size={20} className="group-hover:rotate-12 transition-transform duration-300" />
            Projects
            <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform duration-300" />
          </button>
          <Switch />
        </div>
      </div>
    </section>
  );
}