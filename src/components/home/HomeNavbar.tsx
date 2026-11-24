import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ViewMode, LanguageCode } from '../../types';
import { LANGUAGES } from '../../data/translations';
import { useTranslation } from '../../hooks/useTranslation';
import { 
  Sparkles, 
  Camera, 
  Globe, 
  ChevronDown, 
  Menu, 
  X, 
  Compass, 
  BookOpen, 
  Map, 
  Info, 
  Home
} from 'lucide-react';

interface HomeNavbarProps {
  activeView: ViewMode;
  setActiveView: (view: ViewMode) => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
}

export const HomeNavbar: React.FC<HomeNavbarProps> = ({
  activeView,
  setActiveView,
  language,
  setLanguage
}) => {
  const [showLangDropdown, setShowLangDropdown] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const t = useTranslation(language);

  const currentLang = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  const navItems = [
    { id: 'home', label: t['home'] || 'Home', view: 'home' as ViewMode, icon: Home },
    { id: 'ar', label: t['arExperience'] || 'AR Experience', view: 'scan' as ViewMode, icon: Camera },
    { id: 'map', label: t['heritageMap'] || 'Heritage Map', view: 'live_map' as ViewMode, icon: Map },
    { id: 'stories', label: t['stories'] || 'Stories', view: 'living_voices' as ViewMode, icon: BookOpen },
    { id: 'about', label: t['aboutEchoRoots'] || t['aboutEchoGuide'] || t['about'] || (language === 'hi' ? 'इकोरूट्स के बारे में' : 'About EchoRoots'), view: 'about' as ViewMode, icon: Info }
  ];

  return (
    <motion.header 
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 left-0 right-0 z-50 px-4 pointer-events-none"
    >
      <div className="max-w-6xl w-[92%] sm:w-[88%] mx-auto pointer-events-auto">
        <div className="relative flex items-center justify-between h-14 px-4 sm:px-6 rounded-full bg-[#FAF8F4]/88 backdrop-blur-2xl border border-[#C46A4A]/12 shadow-[0_12px_40px_rgba(196,106,74,0.08)] transition-all">
          
          {/* BRANDING LOGO */}
          <button
            onClick={() => setActiveView('home')}
            className="flex items-center gap-2.5 group cursor-pointer text-left focus:outline-none"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#C46A4A] to-[#D4845E] border border-white/30 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-280">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-base font-extrabold tracking-tight text-[#2C2420] group-hover:text-[#C46A4A] transition-colors duration-280">
              {t['appName'] || (language === 'hi' ? 'इकोरूट्स' : 'EchoRoots')}
            </span>
          </button>

          {/* CENTER DESKTOP NAV LINKS */}
          <nav className="hidden md:flex items-center gap-1 p-1 rounded-full bg-[#2C2420]/5 backdrop-blur-md">
            {navItems.map((item) => {
              const isActive = activeView === item.view || (item.id === 'home' && activeView === 'home');
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.view)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-280 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#2C2420] shadow-sm font-bold'
                      : 'text-[#2C2420]/60 hover:text-[#2C2420] hover:bg-white/50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* RIGHT ACTION CONTROLS */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Dropdown Selector */}
            <div className="relative">
              <button
                onClick={() => setShowLangDropdown(!showLangDropdown)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2C2420]/5 hover:bg-[#2C2420]/10 text-[#2C2420] text-xs font-semibold transition-colors duration-280 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[#2C2420]/60" />
                <span>{currentLang.code.toUpperCase()}</span>
                <ChevronDown className="w-3 h-3 text-[#2C2420]/40" />
              </button>

              {/* Language Menu Modal */}
              <AnimatePresence>
                {showLangDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-48 rounded-2xl bg-[#FAF8F4] border border-[#C46A4A]/15 shadow-2xl p-2 z-50"
                  >
                    <div className="text-[10px] font-semibold text-[#2C2420]/50 uppercase px-3 py-1 tracking-wider">
                      {t['selectLanguage'] || 'Select Language'}
                    </div>
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setShowLangDropdown(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 rounded-xl text-xs flex items-center justify-between font-medium cursor-pointer transition-colors duration-280 ${
                          language === lang.code
                            ? 'bg-[#C46A4A] text-white font-bold'
                            : 'text-[#2C2420] hover:bg-[#C46A4A]/8'
                        }`}
                      >
                        <span>{lang.nativeName}</span>
                        <span className="text-[10px] opacity-70">{lang.code.toUpperCase()}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Try AR CTA Button */}
            <button
              onClick={() => setActiveView('scan')}
              className="er-pill-btn text-xs"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>{t['tryAr'] || 'Try AR'}</span>
            </button>


            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded-full bg-[#2C2420]/5 text-[#2C2420] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              className="md:hidden mt-2 p-3 rounded-3xl bg-[#FAF8F4]/95 backdrop-blur-2xl border border-[#C46A4A]/12 shadow-2xl space-y-1"
            >
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveView(item.view);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-xs font-semibold text-left cursor-pointer transition-colors duration-280 ${
                      activeView === item.view
                        ? 'bg-[#C46A4A] text-white font-bold'
                        : 'text-[#2C2420] hover:bg-[#C46A4A]/8'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};
