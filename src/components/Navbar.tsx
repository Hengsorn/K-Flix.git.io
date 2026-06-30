import { useState, useEffect } from 'react';
import { Menu, X, User, Bell, Film } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onProfileClick: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onProfileClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Profil', id: 'profil' },
    { label: 'Drama', id: 'drama' },
    { label: 'Movie', id: 'movie' },
    { label: 'Help', id: 'help' }
  ];

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/95 backdrop-blur-md shadow-lg border-b border-white/5 py-4' : 'bg-gradient-to-b from-black/80 to-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setActiveTab('home')}>
          <span className="text-2xl md:text-3xl font-extrabold tracking-tighter text-[#E50914] select-none hover:opacity-90 transition-opacity">
            NETFLIX
          </span>
          <span className="text-[10px] font-bold tracking-widest text-white/50 bg-red-600/20 px-1.5 py-0.5 rounded border border-red-600/30 uppercase">
            K-Flix
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              id={`nav-${item.id}`}
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsOpen(false);
              }}
              className={`text-sm font-medium transition-all duration-200 relative py-1 ${
                activeTab === item.id ? 'text-white font-semibold' : 'text-gray-400 hover:text-white'
              }`}
            >
              {item.label}
              {activeTab === item.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#E50914]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Right Actions */}
        <div className="hidden md:flex items-center space-x-6 text-white">
          <button className="text-gray-300 hover:text-white transition-colors relative">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 bg-[#E50914] text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              3
            </span>
          </button>
          <button
            onClick={onProfileClick}
            className="flex items-center space-x-2 bg-white/5 hover:bg-white/10 transition-colors border border-white/10 px-3 py-1.5 rounded-full"
          >
            <User size={16} className="text-[#E50914]" />
            <span className="text-xs font-semibold">User Profile</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-4">
          <button className="text-white relative">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 bg-[#E50914] text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              3
            </span>
          </button>
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className="text-white hover:text-gray-300 focus:outline-none"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-black/95 border-b border-white/10 w-full overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  id={`nav-mob-${item.id}`}
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsOpen(false);
                  }}
                  className={`text-left text-base font-semibold py-2 px-3 rounded-md transition-colors ${
                    activeTab === item.id ? 'bg-[#E50914]/10 text-[#E50914] border-l-4 border-[#E50914]' : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="h-[1px] bg-white/10 my-2"></div>
              <button
                onClick={() => {
                  onProfileClick();
                  setIsOpen(false);
                }}
                className="flex items-center space-x-3 text-gray-300 hover:text-white py-2 px-3 rounded-md hover:bg-white/5 text-left"
              >
                <User size={18} className="text-[#E50914]" />
                <span className="text-base font-semibold">User Profile</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
