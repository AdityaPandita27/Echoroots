import React, { useState } from 'react';
import { ViewMode, LanguageCode, CurrencyCode, UserAuthProfile } from '../../types';
import { LANGUAGES } from '../../data/translations';
import { useTranslation } from '../../hooks/useTranslation';
import { CURRENCIES } from '../../services/currencyService';
import { Sparkles } from 'lucide-react';

interface NavbarProps {
  activeView: ViewMode;
  setActiveView: (view: ViewMode) => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  currency: CurrencyCode;
  setCurrency: (curr: CurrencyCode) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  onOpenApiStatus: () => void;
  onOpenOfflinePack: () => void;
  onReplayIntro: () => void;
  user?: UserAuthProfile;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  setActiveView,
  language,
  setLanguage,
  currency,
  setCurrency,
  isDarkMode,
  setIsDarkMode,
  onOpenApiStatus,
  onOpenOfflinePack,
  onReplayIntro,
  user
}) => {
  const [showLangModal, setShowLangModal] = useState<boolean>(false);
  const [showCurrencyModal, setShowCurrencyModal] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const t = useTranslation(language);
  const currentLangObj = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  return (
    <>
      <header className="sticky top-3 z-40 mx-auto max-w-7xl px-4 sm:px-6">
        <div className={`flex items-center justify-between h-16 px-4 sm:px-6 rounded-full backdrop-blur-2xl transition-all duration-300 ${
          isDarkMode
            ? 'bg-[#2C2420]/85 border border-[#C46A4A]/20 shadow-[0_16px_40px_rgba(0,0,0,0.4)] text-[#F5EDE4]'
            : 'bg-[#FAF8F4]/85 border border-[#C46A4A]/15 shadow-[0_12px_35px_rgba(196,106,74,0.06)] text-[#2C2420]'
        }`}>
          {/* LOGO & BRANDING */}
          <button
            onClick={() => setActiveView('home')}
            aria-label={t['appName'] ? `${t['appName']} Home` : (language === 'hi' ? 'इकोरूट्स होम' : 'EchoRoots Home')}
            className="flex items-center gap-3 group cursor-pointer text-left"
          >
            <div className="relative w-10 h-10 rounded-full bg-gradient-to-tr from-[#C46A4A] via-[#D4845E] to-[#7A9E7E] border border-white/30 flex items-center justify-center shadow-[0_4px_20px_rgba(196,106,74,0.35)] group-hover:scale-105 transition-all duration-280">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8m0 0a5 5 0 01-5-5 5 5 0 1110 0 5 5 0 01-5 5zm0-8a3 3 0 100-6 3 3 0 000 6z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 13a4 4 0 00-4 4v4m8-4a4 4 0 00-4-4" />
              </svg>
              <div className="absolute inset-0 rounded-full border border-white/20 animate-pulse" />
            </div>

            <div className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C46A4A]/10 border border-[#C46A4A]/20">
            <Sparkles className="w-3.5 h-3.5 text-[#C46A4A]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C46A4A]">
              {t['taglineUpper'] || 'TRAVEL DEEPER • DISCOVER ROOTS'}
            </span>
          </div>
          </button>

          {/* CENTER FLOATING NAV PILL */}
          <nav
            aria-label="Header Navigation"
            className={`hidden lg:flex items-center gap-1 p-1.5 rounded-full backdrop-blur-2xl border ${
            isDarkMode
              ? 'bg-[#2C2420]/70 border-[#C46A4A]/20 shadow-lg'
              : 'bg-white/60 border-[#C46A4A]/12 shadow-[inset_0_1px_2px_rgba(255,255,255,0.8)]'
          }`}>
            {[
              { id: 'home', label: t['home'] || 'Home' },
              { id: 'scan', label: t['arExperience'] || 'AR Experience' },
              { id: 'live_map', label: t['liveMap'] || 'Heritage Map' },
              { id: 'living_voices', label: t['stories'] || 'Stories' },
              { id: 'about', label: t['aboutEchoRoots'] || t['aboutEchoGuide'] || t['about'] || (language === 'hi' ? 'इकोरूट्स के बारे में' : 'About EchoRoots') }
            ].map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id as ViewMode)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-all duration-280 cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#C46A4A] to-[#D4845E] text-white font-bold shadow-[0_4px_15px_rgba(196,106,74,0.35)]'
                      : isDarkMode
                        ? 'text-stone-300 hover:text-[#D4845E] hover:bg-[#C46A4A]/10'
                        : 'text-[#2C2420]/70 hover:text-[#C46A4A] hover:bg-[#C46A4A]/8'
                  }`}
                >
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" aria-hidden="true" />}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* RIGHT ACTION CONTROLS PILL */}
          <div className="flex items-center gap-2">
            <div className={`hidden sm:flex items-center gap-2 p-1 rounded-full backdrop-blur-2xl border ${
              isDarkMode
                ? 'bg-[#2C2420]/70 border-[#C46A4A]/20'
                : 'bg-white/60 border-[#C46A4A]/12 shadow-sm'
            }`}>
              {/* Language Selector Button */}
              <button
                onClick={() => setShowLangModal(true)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold hover:bg-[#C46A4A]/10 transition-all duration-280 cursor-pointer ${
                  isDarkMode ? 'text-stone-200' : 'text-[#2C2420]'
                }`}
                title={t['selectLanguage'] || 'Select Language'}
                aria-label={t['selectLanguage'] || 'Select Language'}
              >
                <span aria-hidden="true">🌐</span>
                <span>{currentLangObj.code.toUpperCase()}</span>
                <span className="text-[10px] opacity-60" aria-hidden="true">∨</span>
              </button>

              <span className="w-px h-4 bg-[#C46A4A]/15" aria-hidden="true" />

              {/* Theme Toggle Button */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="w-8 h-8 rounded-full bg-[#C46A4A]/10 border border-[#C46A4A]/25 text-[#C46A4A] flex items-center justify-center hover:bg-[#C46A4A] hover:text-white transition-all duration-280 cursor-pointer"
                title={t['toggleTheme'] || 'Toggle Theme'}
                aria-label={isDarkMode ? (t['switchToLightMode'] || 'Switch to light mode') : (t['switchToDarkMode'] || 'Switch to dark mode')}
              >
                {isDarkMode ? '🌙' : '☀️'}
              </button>

              {/* CTA Try AR Button */}
              <button
                onClick={() => setActiveView('scan')}
                className="er-pill-btn"
                aria-label="Try AR Experience"
              >
                <span>{t['tryAr'] || 'Try AR'}</span>
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? (t['closeMobileMenu'] || 'Close mobile menu') : (t['openMobileMenu'] || 'Open mobile menu')}
              aria-expanded={mobileMenuOpen}
              className="xl:hidden w-10 h-10 rounded-2xl bg-[#C46A4A]/10 border border-[#C46A4A]/25 text-[#C46A4A] flex items-center justify-center cursor-pointer font-bold"
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>

      {/* LANGUAGE MODAL */}
      {showLangModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xl animate-fade-in" role="dialog" aria-modal="true" aria-labelledby="lang-modal-title">
          <div className={`relative w-full max-w-lg p-6 sm:p-8 rounded-[2rem] backdrop-blur-2xl border shadow-2xl transition-all ${
            isDarkMode
              ? 'bg-[#2C2420]/92 border-[#C46A4A]/25 text-[#F5EDE4]'
              : 'bg-[#FAF8F4]/95 border-[#C46A4A]/15 text-[#2C2420]'
          }`}>
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-[#C46A4A]/15">
              <div className="flex items-center gap-3">
                <span className="text-2xl p-2 rounded-2xl bg-[#C46A4A]/10" aria-hidden="true">🌐</span>
                <h3 id="lang-modal-title" className="text-lg font-bold tracking-wider uppercase text-[#C46A4A]">
                  {t['chooseYourLanguage'] || 'CHOOSE YOUR LANGUAGE'}
                </h3>
              </div>
              <button
                onClick={() => setShowLangModal(false)}
                aria-label="Close language selection"
                className="w-9 h-9 rounded-full bg-[#C46A4A]/10 border border-[#C46A4A]/20 flex items-center justify-center text-sm hover:bg-[#C46A4A] hover:text-white transition-colors duration-280 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[60vh] overflow-y-auto pr-1">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code);
                    setShowLangModal(false);
                  }}
                  className={`flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all duration-280 cursor-pointer ${
                    language === lang.code
                      ? 'bg-gradient-to-r from-[#C46A4A] to-[#D4845E] text-white font-bold border-transparent shadow-[0_4px_20px_rgba(196,106,74,0.35)]'
                      : isDarkMode
                        ? 'bg-[#2C2420]/50 border-[#C46A4A]/12 text-stone-200 hover:bg-[#C46A4A]/15'
                        : 'bg-white/70 border-[#C46A4A]/10 text-[#2C2420] hover:bg-[#C46A4A]/8'
                  }`}
                >
                  <span className="text-2xl">{lang.flag}</span>
                  <div>
                    <div className="text-sm font-semibold">{lang.nativeName}</div>
                    <div className="text-[10px] opacity-80">{lang.name}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CURRENCY MODAL */}
      {showCurrencyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xl animate-fade-in">
          <div className={`relative w-full max-w-md p-6 sm:p-8 rounded-[2rem] backdrop-blur-2xl border shadow-2xl transition-all ${
            isDarkMode
              ? 'bg-[#2C2420]/92 border-[#C46A4A]/25 text-[#F5EDE4]'
              : 'bg-[#FAF8F4]/95 border-[#C46A4A]/15 text-[#2C2420]'
          }`}>
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-[#C46A4A]/15">
              <div className="flex items-center gap-3">
                <span className="text-2xl p-2 rounded-2xl bg-[#C46A4A]/10">💰</span>
                <h3 className="text-lg font-bold tracking-wider uppercase text-[#C46A4A]">
                  {t['selectCurrency'] || 'SELECT CURRENCY'}
                </h3>
              </div>
              <button
                onClick={() => setShowCurrencyModal(false)}
                className="w-9 h-9 rounded-full bg-[#C46A4A]/10 border border-[#C46A4A]/20 flex items-center justify-center text-sm hover:bg-[#C46A4A] hover:text-white transition-colors duration-280 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto">
              {Object.values(CURRENCIES).map((curr) => (
                <button
                  key={curr.code}
                  onClick={() => {
                    setCurrency(curr.code);
                    setShowCurrencyModal(false);
                  }}
                  className={`flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all duration-280 cursor-pointer ${
                    currency === curr.code
                      ? 'bg-gradient-to-r from-[#C46A4A] to-[#D4845E] text-white font-bold border-transparent shadow-[0_4px_20px_rgba(196,106,74,0.35)]'
                      : isDarkMode
                        ? 'bg-[#2C2420]/50 border-[#C46A4A]/12 text-stone-200 hover:bg-[#C46A4A]/15'
                        : 'bg-white/70 border-[#C46A4A]/10 text-[#2C2420] hover:bg-[#C46A4A]/8'
                  }`}
                >
                  <span className="text-xl">{curr.flag}</span>
                  <div>
                    <div className="text-sm font-bold">
                      {curr.symbol} {curr.code}
                    </div>
                    <div className="text-[10px] opacity-80">{curr.name}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className={`xl:hidden fixed inset-x-4 top-24 z-40 p-6 rounded-[2rem] backdrop-blur-2xl border shadow-2xl transition-all ${
          isDarkMode
            ? 'bg-[#2C2420]/95 border-[#C46A4A]/25 text-[#F5EDE4]'
            : 'bg-[#FAF8F4]/95 border-[#C46A4A]/15 text-[#2C2420]'
        }`}>
          <div className="grid grid-cols-2 gap-2.5 mb-2">
            {[
              { id: 'home', label: t['home'] || 'Home', icon: '🏠' },
              { id: 'discover', label: t['discover'] || 'Discover', icon: '🔍' },
              { id: 'explore_india', label: t['exploreIndia'] || 'Explore India', icon: '🗺️' },
              { id: 'scan', label: t['scanMonument'] || 'Scan Monument', icon: '📷' },
              { id: 'echo_ai', label: t['echoAi'] || 'Echo AI', icon: '💬' },
              { id: 'plan_journey', label: t['planBtn'] || 'Plan Journey', icon: '✈️' },
              { id: 'live_map', label: t['liveMap'] || 'Live Map', icon: '🗺️' },
              { id: 'offline_maps', label: t['offlineMaps'] || 'Offline Maps', icon: '📥' },
              { id: 'weather', label: t['weather'] || 'Weather', icon: '🌤️' },
              { id: 'my_journey', label: t['myJourney'] || 'My Journey', icon: '📑' },
              { id: 'about', label: t['aboutEchoRoots'] || t['aboutEchoGuide'] || (language === 'hi' ? 'इकोरूट्स के बारे में' : 'About EchoRoots'), icon: 'ℹ️' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id as ViewMode);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-2.5 p-3.5 rounded-2xl text-xs font-semibold transition-all duration-280 cursor-pointer ${
                  activeView === item.id
                    ? 'bg-gradient-to-r from-[#C46A4A] to-[#D4845E] text-white font-bold shadow-md'
                    : isDarkMode
                      ? 'bg-[#2C2420]/50 border border-[#C46A4A]/12 hover:bg-[#C46A4A]/15'
                      : 'bg-white/70 border border-[#C46A4A]/10 hover:bg-[#C46A4A]/8'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Quick Mobile Language Switcher */}
          <div className="pt-3 border-t border-[#C46A4A]/15 flex items-center justify-between sm:hidden">
            <button
              onClick={() => {
                setShowLangModal(true);
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C46A4A]/10 text-xs font-semibold text-[#C46A4A]"
            >
              <span>🌐</span>
              <span>{currentLangObj.nativeName} ({currentLangObj.code.toUpperCase()})</span>
            </button>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-xl bg-[#C46A4A]/10 text-xs text-[#C46A4A]"
            >
              {isDarkMode ? '🌙' : '☀️'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

