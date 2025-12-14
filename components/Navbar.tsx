import React, { useState, useEffect } from 'react';
import { Dumbbell } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, action: string) => {
    e.preventDefault();
    onNavigate(action);
    window.scrollTo(0, 0);
  };

  const navLinks = [
    { name: 'Home', action: 'home' },
    { name: 'About Us', action: 'about' },
    { name: 'Services', action: 'services' },
    { name: 'Membership Plans', action: 'pricing' },
    { name: 'Timetable', action: 'timetable' },
    { name: 'Gallery', action: 'gallery' },
  ];

  // Logic to ensure header is visible:
  // Show solid background if we are scrolled down OR if we are NOT on the home page.
  const showSolidBackground = isScrolled || currentPage !== 'home';

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        showSolidBackground 
          ? 'bg-slate-950/95 backdrop-blur-md py-4 border-b border-white/10 shadow-xl' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <div 
            className="flex items-center gap-2 cursor-pointer group flex-shrink-0" 
            onClick={() => onNavigate('home')}
          >
            <div className="bg-indigo-600 p-2 rounded-lg group-hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/20">
              <Dumbbell className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tighter text-white">
              FIT<span className="text-indigo-500 group-hover:text-indigo-400 transition-colors">FLEX</span>
            </span>
          </div>

          {/* Nav Links - Always Visible, Scrollable on Mobile */}
          <div className="flex-1 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
            <div className="flex items-center justify-end space-x-6 min-w-max px-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={`#${link.action}`}
                  onClick={(e) => handleNavClick(e, link.action)}
                  className={`text-sm font-bold tracking-wide transition-all hover:-translate-y-0.5 whitespace-nowrap ${
                    currentPage === link.action
                    ? 'text-indigo-400' 
                    : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#join" 
                onClick={(e) => { e.preventDefault(); onNavigate('pricing'); }}
                className="bg-white text-slate-950 px-6 py-2.5 rounded-full font-bold hover:bg-indigo-600 hover:text-white transition-all transform hover:scale-105 shadow-lg hover:shadow-indigo-500/25 whitespace-nowrap"
              >
                Join Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;