import { useState, useEffect } from 'react';
import { Menu, X, Phone, HeartPulse, Clock, MapPin, Calendar, ShieldAlert } from 'lucide-react';
import { HOSPITAL_CONTACT_INFO } from '../data';
import Logo from './Logo';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function Header({ currentPage, onPageChange }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'departments', label: 'Departments' },
    { id: 'doctors', label: 'Doctors' },
    { id: 'services', label: 'Services' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'appointment', label: 'Appointment' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNavClick = (pageId: string) => {
    onPageChange(pageId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="w-full z-40">
      {/* Top Utility Banner (Hidden on small mobile screens to prevent clutter) */}
      <div className="bg-primary text-white text-xs py-2 px-4 shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          {/* Left: Quick Location & Working hours */}
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5 text-blue-100">
              <MapPin className="w-3.5 h-3.5 text-accent animate-pulse" />
              <span>Near Jail Gate, NH-31, Begusarai</span>
            </span>
            <span className="hidden md:flex items-center gap-1.5 text-blue-100">
              <Clock className="w-3.5 h-3.5 text-accent" />
              <span>OPD: 9:00 AM - 8:00 PM | Emergency: 24 Hours</span>
            </span>
          </div>

          {/* Right: Urgent Hotlines */}
          <div className="flex items-center gap-4 flex-wrap">
            <a
              href={`tel:${HOSPITAL_CONTACT_INFO.emergencyPhone}`}
              className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white font-bold px-2.5 py-1 rounded transition-colors text-xs"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>ER HELP: {HOSPITAL_CONTACT_INFO.emergencyPhone}</span>
            </a>
            <a
              href={`tel:${HOSPITAL_CONTACT_INFO.ambulancePhone}`}
              className="hidden lg:flex items-center gap-1.5 hover:text-accent font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Ambulance: {HOSPITAL_CONTACT_INFO.ambulancePhone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Transparent sticky glass navbar */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'fixed top-0 left-0 bg-[#0B1528]/95 backdrop-blur-md shadow-xl border-b border-white/10 py-3 z-50 text-white'
            : 'absolute bg-[#0B1528]/85 backdrop-blur-md text-white py-4 border-b border-white/5'
        }`}
        style={{ zIndex: 100 }}
      >
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          {/* Logo Brand Frame */}
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center cursor-pointer group py-1"
          >
            <Logo 
              variant="dark" 
              className="h-10 sm:h-12 w-auto transition-transform duration-300 group-hover:scale-[1.03]" 
            />
          </div>

          {/* Desktop Navigation Link Menu */}
          <div className="hidden lg:flex items-center gap-1.5">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              const linkColorClass = isActive
                ? 'bg-secondary text-white font-black px-3.5 py-2'
                : 'text-slate-300 hover:text-white hover:bg-white/10 px-3.5 py-2';

              return (
                <button
                  id={`nav-link-${item.id}`}
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${linkColorClass}`}
                >
                  {item.label}
                </button>
              );
            })}

            {/* Quick Consultation Booking Button */}
            <button
              id="header-cta-book"
              onClick={() => handleNavClick('appointment')}
              className="ml-2 font-bold text-xs tracking-wider uppercase bg-secondary hover:bg-secondary/90 text-white px-4 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform active:scale-95 flex items-center gap-1.5 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Action Icon */}
          <div className="flex items-center lg:hidden gap-3">
            <button
              id="header-cta-book-mobile"
              onClick={() => handleNavClick('appointment')}
              className="bg-secondary text-white text-xs px-3 py-2 rounded-lg font-semibold flex items-center gap-1 shadow"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book</span>
            </button>

            <button
              id="header-hamburger-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg transition-colors cursor-pointer text-white hover:bg-slate-800"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 animate-pulse" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden absolute top-full left-0 w-full bg-[#0B1528] shadow-2xl border-t border-white/5 overflow-hidden"
            >
              <div className="px-4 py-3 flex flex-col gap-1 max-h-[80vh] overflow-y-auto">
                {navItems.map((item) => {
                  const isActive = currentPage === item.id;
                  return (
                    <button
                      id={`nav-link-mobile-${item.id}`}
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`text-left w-full px-4 py-3 rounded-lg text-sm font-semibold transition-all flex items-center justify-between ${
                        isActive
                          ? 'bg-secondary text-white'
                          : 'text-slate-200 hover:bg-white/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.id === 'emergency-care' && (
                        <span className="bg-red-500 text-white text-[10px] uppercase font-bold px-1.5 py-0.5 rounded-full animate-pulse">
                          24h
                        </span>
                      )}
                    </button>
                  );
                })}

                <div className="border-t border-white/10 pt-3 pb-2 mt-2">
                  <a
                    href={`tel:${HOSPITAL_CONTACT_INFO.emergencyPhone}`}
                    className="flex items-center justify-center gap-2 bg-rose-600 text-white font-bold py-3 px-4 rounded-xl text-sm leading-none"
                  >
                    <ShieldAlert className="w-4 h-4 animate-bounce" />
                    <span>ER Helplines: {HOSPITAL_CONTACT_INFO.emergencyPhone}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      {/* Spacer so content is not blocked by sticky bar (except on home hero where it sits absolute) */}
      {!currentPage.includes('home') && <div className="h-[80px]" />}
    </header>
  );
}
