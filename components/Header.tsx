import React, { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, sectionId?: string) => {
    e.preventDefault();
    if (sectionId) {
      onNavClick(sectionId);
      setIsOpen(false);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled 
          ? 'bg-gray-900/90 backdrop-blur-md border-gray-800 py-3 shadow-lg' 
          : 'bg-gray-900/50 backdrop-blur-sm border-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        {/* Logo Section */}
        <div 
          className="flex items-center gap-2 cursor-pointer group select-none" 
          onClick={(e) => handleNavClick(e, 'home')}
        >
          <div className="relative">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 p-1.5 rounded-lg group-hover:border-red-500/50 transition-colors">
               <Zap className="text-red-500 w-5 h-5" fill="currentColor" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-white tracking-tight leading-none">
              Flew <span className="text-red-500">AI</span>
            </span>
          </div>
        </div>

        {/* Desktop Nav - Standard Layout */}
        <nav className="hidden xl:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.sectionId)}
              className="text-gray-300 hover:text-white px-4 py-2 rounded-lg transition-all duration-200 hover:bg-white/5 font-medium text-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <span className="text-[10px] text-green-400 font-bold bg-green-500/10 px-2 py-1 rounded-full border border-green-500/20 hidden lg:block animate-pulse">
            ● +۵۰k وظیفه روزانه
          </span>
          <a 
            href="#"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="bg-white hover:bg-gray-100 text-gray-900 font-bold py-2 px-6 rounded-lg shadow-lg transition-all text-sm"
          >
            مشاوره رایگان
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="xl:hidden text-gray-300 hover:text-white focus:outline-none p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <div 
        className={`xl:hidden absolute w-full left-0 top-full bg-gray-900 border-b border-gray-800 shadow-xl transition-all duration-300 origin-top ${
          isOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 h-0 overflow-hidden'
        }`}
      >
        <div className="flex flex-col p-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-gray-300 hover:text-white hover:bg-gray-800 px-4 py-3 rounded-lg transition-colors font-medium text-sm flex justify-between items-center"
              onClick={(e) => handleNavClick(e, item.sectionId)}
            >
              {item.label}
            </a>
          ))}
          <div className="h-px bg-gray-800 my-2"></div>
          <a 
            href="#" 
            onClick={(e) => handleNavClick(e, 'contact')}
            className="bg-red-600 text-white font-bold py-3 rounded-lg text-center text-sm hover:bg-red-500 transition-colors"
          >
            دریافت مشاوره
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;