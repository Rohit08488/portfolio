import { useState } from 'react';
import { Menu, X, Rocket } from 'lucide-react';

export default function CosmicHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'Introduction', target: 'intro' },
    { label: 'Skills', target: 'skills' },
    { label: 'Projects', target: 'projects' },
    { label: 'Contact Me', target: 'contact' }
  ];

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@300;400;500;600;700&family=Audiowide&family=Exo+2:wght@400;500;600;700&display=swap');

        .font-orbitron { font-family: 'Orbitron', sans-serif; }
        .font-exo { font-family: 'Exo 2', sans-serif; }

        @keyframes glow {
          0%, 100% { text-shadow: 0 0 10px #1E90FF, 0 0 20px rgba(30, 144, 255, 0.5); }
          50% { text-shadow: 0 0 20px #1E90FF, 0 0 30px #4169E1; }
        }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .logo-glow { animation: glow 2s ease-in-out infinite; }
      `}</style>

      <header className="bg-gradient-to-b from-[#0A1428] to-[#0D1F3C] border-opacity-30 sticky top-0 z-50 backdrop-blur-md transition-all duration-300" style={{ animation: 'slideDown 0.6s ease-out' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">

            {/* Logo */}
            <div className="flex-shrink-0 group cursor-pointer" onClick={() => scrollToSection('intro')}>
              <div className="flex items-center gap-2">
                <Rocket size={28} className="text-[#1E90FF] group-hover:rotate-12 transition-transform duration-300" />
                <div className="text-2xl font-bold font-orbitron logo-glow">
                  <span className="text-white">RK</span>
                  <span className="text-[#4169E1]">.</span>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-1">
              {navItems.map((item, index) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.target)}
                  className="px-4 py-2 text-gray-300 hover:text-[#1E90FF] transition-all duration-300 relative group text-sm font-exo font-medium"
                  style={{ animation: `slideDown 0.6s ease-out ${index * 0.1}s both` }}
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#1E90FF] to-[#4169E1] group-hover:w-full transition-all duration-300"></span>
                </button>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:block">
              <button className="px-6 py-2 bg-gradient-to-r from-[#1E90FF] to-[#4169E1] text-white font-semibold font-orbitron rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-[#1E90FF]/50 hover:scale-105 border border-[#1E90FF] border-opacity-50"
                style={{ boxShadow: '0 0 20px rgba(30, 144, 255, 0.3)' }}>
                Open for Work
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-[#1E90FF] hover:text-[#4169E1] transition-all duration-300 hover:scale-110"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden pb-4 border-t border-[#1E90FF] border-opacity-30 mt-4 space-y-2 animate-in fade-in duration-300">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    scrollToSection(item.target);
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-3 text-gray-300 hover:text-[#1E90FF] hover:bg-[#1E90FF] hover:bg-opacity-10 transition-all duration-300 rounded-lg font-exo"
                >
                  {item.label}
                </button>
              ))}
              <button className="w-full mx-0 mt-4 px-6 py-2 bg-gradient-to-r from-[#1E90FF] to-[#4169E1] text-white font-semibold font-orbitron rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-[#1E90FF]/50 border border-[#1E90FF] border-opacity-50">
                Open for Work

              </button>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}