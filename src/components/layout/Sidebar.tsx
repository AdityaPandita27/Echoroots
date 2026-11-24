import React, { useState } from 'react';
import { ViewMode, LanguageCode } from '../../types';
import { useTranslation } from '../../hooks/useTranslation';
import { ImageWithFallback } from '../common/ImageWithFallback';

interface SidebarProps {
  activeView: ViewMode;
  setActiveView: (view: ViewMode) => void;
  savedCount: number;
  isDarkMode?: boolean;
  language?: LanguageCode;
  collapsed?: boolean;
  setCollapsed?: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  setActiveView,
  isDarkMode = false,
  language = 'en',
  collapsed: externalCollapsed,
  setCollapsed: externalSetCollapsed
}) => {
  const [internalCollapsed, setInternalCollapsed] = useState<boolean>(false);
  const isCollapsed = externalCollapsed !== undefined ? externalCollapsed : internalCollapsed;

  const toggleCollapse = () => {
    if (externalSetCollapsed) {
      externalSetCollapsed(!isCollapsed);
    } else {
      setInternalCollapsed(!isCollapsed);
    }
  };

  const t = useTranslation(language);

  const menuItems = [
    { id: 'home', label: t['home'] || 'Home', icon: '🏠' },
    { id: 'discover', label: t['discover'] || 'Discover', icon: '🧭' },
    { id: 'explore_india', label: t['exploreIndia'] || 'Explore India', icon: '🗺️' },
    { id: 'scan', label: t['scanMonument'] || 'Scan Monument', icon: '📷' },
    { id: 'echo_ai', label: t['echoAi'] || 'Echo AI', icon: '💬' },
    { id: 'plan_journey', label: t['planBtn'] || 'Plan My Journey', icon: '✈️' },
    { id: 'live_map', label: t['liveMap'] || 'Live Heritage Map', icon: '🗺️' },
    { id: 'offline_maps', label: t['offlineMaps'] || 'Offline Map Data', icon: '📥' },
    { id: 'weather', label: t['weather'] || 'Weather', icon: '🌤️' },
    { id: 'my_journey', label: t['myJourney'] || 'My Journey', icon: '📑' },
    { id: 'about', label: t['aboutEchoRoots'] || t['aboutEchoGuide'] || (language === 'hi' ? 'इकोरूट्स के बारे में' : 'About EchoRoots'), icon: 'ℹ️' }
  ];

  return (
    <aside
      aria-label="Sidebar Navigation"
      className={`hidden lg:flex flex-col fixed left-4 top-24 z-30 max-h-[calc(100vh-7.5rem)] overflow-y-auto scrollbar-none transition-all duration-300 ease-in-out rounded-3xl p-3.5 border backdrop-blur-2xl ${
        isCollapsed ? 'w-20' : 'w-64'
      } ${
        isDarkMode
          ? 'liquid-glass-dark border-[#C46A4A]/20 shadow-[0_16px_40px_rgba(0,0,0,0.45)] text-[#F5EDE4]'
          : 'liquid-glass-light border-[#C46A4A]/15 shadow-[0_12px_35px_rgba(196,106,74,0.08)] text-[#2C2420]'
      }`}
    >
      {/* Top Header & Collapse Button */}
      <div className="h-9 flex items-center justify-between px-2 mb-3 pb-3 border-b border-[#C46A4A]/15 shrink-0">
        {!isCollapsed ? (
          <span className="text-[10px] font-bold tracking-widest text-[#C46A4A] uppercase truncate">
            {t['navigation'] || 'NAVIGATION'}
          </span>
        ) : (
          <div className="w-full flex justify-center">
            <button
              onClick={toggleCollapse}
              className="w-7 h-7 rounded-full bg-[#C46A4A]/15 border border-[#C46A4A]/30 text-[#C46A4A] flex items-center justify-center text-xs hover:bg-[#C46A4A] hover:text-white transition-all duration-280 cursor-pointer shadow-xs"
              title={t['expandSidebar'] || 'Expand Sidebar'}
              aria-label={t['expandSidebar'] || 'Expand Sidebar'}
              aria-expanded={false}
            >
              →
            </button>
          </div>
        )}
        {!isCollapsed && (
          <button
            onClick={toggleCollapse}
            className="w-7 h-7 rounded-full bg-[#C46A4A]/15 border border-[#C46A4A]/30 text-[#C46A4A] flex items-center justify-center text-xs hover:bg-[#C46A4A] hover:text-white transition-all duration-280 cursor-pointer shrink-0 shadow-xs"
            title={t['collapseSidebar'] || 'Collapse Sidebar'}
            aria-label={t['collapseSidebar'] || 'Collapse Sidebar'}
            aria-expanded={true}
          >
            ←
          </button>
        )}
      </div>

      {/* Nav List */}
      <nav className="space-y-1 shrink-0" aria-label="Main Views">
        {menuItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as ViewMode)}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full h-11 flex items-center gap-3 px-3 rounded-2xl text-xs font-semibold transition-all duration-280 cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-[#C46A4A] to-[#D4845E] text-white font-bold shadow-[0_4px_20px_rgba(196,106,74,0.35)] scale-[1.02]'
                  : isDarkMode
                    ? 'text-stone-300 hover:text-[#D4845E] hover:bg-[#C46A4A]/14'
                    : 'text-[#2C2420]/75 hover:text-[#C46A4A] hover:bg-[#C46A4A]/10'
              }`}
              title={isCollapsed ? item.label : undefined}
            >
              <span className="w-6 h-6 flex items-center justify-center text-base shrink-0 text-center" aria-hidden="true">
                {item.icon}
              </span>
              {!isCollapsed && (
                <span className="truncate text-xs font-semibold leading-none flex-1 text-left">
                  {item.label}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Box Card */}
      {!isCollapsed && (
        <div className="mt-4 pt-3 border-t border-[#C46A4A]/15 shrink-0">
          <div className={`relative rounded-2xl p-3 border overflow-hidden group transition-all duration-300 ${
            isDarkMode
              ? 'bg-[#2C2420]/60 border-[#C46A4A]/20 hover:border-[#C46A4A]/40'
              : 'bg-white/70 border-[#C46A4A]/15 hover:border-[#C46A4A]/30 shadow-sm'
          }`}>
            <div className="relative z-10">
              <div className="text-xs font-bold text-[#C46A4A] tracking-tight">
                {t['incredibleIndia'] || 'Incredible India.'}
              </div>
              <div className={`text-[10px] font-medium ${isDarkMode ? 'text-stone-300' : 'text-[#2C2420]/70'}`}>
                {t['infiniteStories'] || 'Infinite Stories.'}
              </div>
            </div>
            <div className="mt-2 h-14 w-full rounded-xl overflow-hidden border border-[#C46A4A]/15 relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=400&q=80"
                alt="Incredible India Taj"
                monumentName="Taj Mahal"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C2420]/70 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};


