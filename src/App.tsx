import React, { useState, useEffect } from 'react';
import { ViewMode, Monument, TripItinerary, AppSettings, UserAuthProfile, CulturalStory, MockSupportTransaction } from './types';
import { MONUMENTS_DATABASE } from './data/monumentsData';
import { TRANSLATIONS } from './data/translations';
import { useTranslation } from './hooks/useTranslation';
import { updateExchangeRates } from './services/currencyService';

// Layout & 3D Components
import { IntroSequence } from './components/3d/IntroSequence';
import { Hero3DCanvas } from './components/3d/Hero3DCanvas';
import { BackgroundSlideDeck } from './components/layout/BackgroundSlideDeck';
import { CustomCursor } from './components/layout/CustomCursor';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { CinematicHomeHero } from './components/home/CinematicHomeHero';

// Lazy Loaded Views & Modals
const HomeHero = React.lazy(() => import('./components/views/HomeHero').then((m) => ({ default: m.HomeHero })));
const MonumentScanner = React.lazy(() => import('./components/views/MonumentScanner').then((m) => ({ default: m.MonumentScanner })));
const EchoAIAssistant = React.lazy(() => import('./components/views/EchoAIAssistant').then((m) => ({ default: m.EchoAIAssistant })));
const JourneyPlanner = React.lazy(() => import('./components/views/JourneyPlanner').then((m) => ({ default: m.JourneyPlanner })));
const HeritageMap = React.lazy(() => import('./components/views/HeritageMap').then((m) => ({ default: m.HeritageMap })));
const StateExplorer = React.lazy(() => import('./components/views/StateExplorer').then((m) => ({ default: m.StateExplorer })));
const MonumentDetailModal = React.lazy(() => import('./components/views/MonumentDetailModal').then((m) => ({ default: m.MonumentDetailModal })));
const HeritageQuiz = React.lazy(() => import('./components/views/HeritageQuiz').then((m) => ({ default: m.HeritageQuiz })));
const MyJourneyView = React.lazy(() => import('./components/views/MyJourneyView').then((m) => ({ default: m.MyJourneyView })));
const LivingVoicesView = React.lazy(() => import('./components/views/LivingVoicesView').then((m) => ({ default: m.LivingVoicesView })));
const WeatherView = React.lazy(() => import('./components/views/WeatherView').then((m) => ({ default: m.WeatherView })));
const AboutView = React.lazy(() => import('./components/views/AboutView').then((m) => ({ default: m.AboutView })));
const OfflineRoutesView = React.lazy(() => import('./components/views/OfflineRoutesView').then((m) => ({ default: m.OfflineRoutesView })));
const MonumentViewer3D = React.lazy(() => import('./components/3d/MonumentViewer3D').then((m) => ({ default: m.MonumentViewer3D })));
const MockUpiModal = React.lazy(() => import('./components/modals/MockUpiModal').then((m) => ({ default: m.MockUpiModal })));
const ApiStatusModal = React.lazy(() => import('./components/views/ApiStatusModal').then((m) => ({ default: m.ApiStatusModal })));
const SettingsModal = React.lazy(() => import('./components/modals/SettingsModal').then((m) => ({ default: m.SettingsModal })));
const AuthModal = React.lazy(() => import('./components/modals/AuthModal').then((m) => ({ default: m.AuthModal })));
const OfflineRoutesModal = React.lazy(() => import('./components/modals/OfflineRoutesModal').then((m) => ({ default: m.OfflineRoutesModal })));

interface ViewLoadingFallbackProps {
  language?: string;
}

const ViewLoadingFallback: React.FC<ViewLoadingFallbackProps> = ({ language }) => {
  const t = useTranslation(language);
  return (
    <div className="w-full h-80 flex items-center justify-center p-8 rounded-[2rem] bg-[#FAF8F4]/80 dark:bg-[#2C2420]/80 border border-[#C46A4A]/20 backdrop-blur-xl shadow-xl">
      <div className="flex flex-col items-center gap-3">
        <div className="w-9 h-9 rounded-full border-2 border-[#C46A4A] border-t-transparent animate-spin" />
        <span className="text-xs font-bold text-[#C46A4A] uppercase tracking-wider animate-pulse">
          {t['loadingEchoExperience'] || 'LOADING ECHO EXPERIENCE...'}
        </span>
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState<boolean>(false);
  const [activeView, setActiveView] = useState<ViewMode>('home');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);

  // Application Settings State
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('echoroots_settings');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return {
      isDarkMode: true,
      brightness: 1.0,
      tricolorCursorEnabled: true,
      audioVolume: 0.8,
      language: 'en',
      currency: 'INR',
      autoPlayIntro: true
    };
  });

  const t = useTranslation(settings.language);

  // User Auth Profile State
  const [user, setUser] = useState<UserAuthProfile>(() => {
    const saved = localStorage.getItem('echoroots_user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return {
      isLoggedIn: false,
      name: 'Guest Traveler',
      email: '',
      badgesEarned: [],
      travelLevel: 'Novice Voyager'
    };
  });

  // User Saved State with LocalStorage Initialization
  const [savedMonumentIds, setSavedMonumentIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('echoroots_saved_monuments');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.warn('Could not read saved monuments from localStorage:', e);
    }
    return [];
  });

  const [savedItineraries, setSavedItineraries] = useState<TripItinerary[]>(() => {
    try {
      const stored = localStorage.getItem('echoroots_saved_itineraries');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.warn('Could not read saved itineraries from localStorage:', e);
    }
    return [];
  });

  const [completedQuizzes, setCompletedQuizzes] = useState<Record<string, number>>(() => {
    try {
      const stored = localStorage.getItem('echoroots_completed_quizzes');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.warn('Could not read completed quizzes from localStorage:', e);
    }
    return {};
  });

  const [mockSupportTransactions, setMockSupportTransactions] = useState<MockSupportTransaction[]>(() => {
    try {
      const stored = localStorage.getItem('echoroots_mock_support_transactions');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.warn('Could not read mock support transactions from localStorage:', e);
    }
    return [];
  });

  const [activeSupportStory, setActiveSupportStory] = useState<CulturalStory | null>(null);

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3500);
  };

  // Sync saved state to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('echoroots_saved_monuments', JSON.stringify(savedMonumentIds));
    } catch (e) {
      console.warn('Could not save monuments to localStorage:', e);
    }
  }, [savedMonumentIds]);

  useEffect(() => {
    try {
      localStorage.setItem('echoroots_saved_itineraries', JSON.stringify(savedItineraries));
    } catch (e) {
      console.warn('Could not save itineraries to localStorage:', e);
    }
  }, [savedItineraries]);

  useEffect(() => {
    try {
      localStorage.setItem('echoroots_completed_quizzes', JSON.stringify(completedQuizzes));
    } catch (e) {
      console.warn('Could not save completed quizzes to localStorage:', e);
    }
  }, [completedQuizzes]);

  useEffect(() => {
    try {
      localStorage.setItem('echoroots_mock_support_transactions', JSON.stringify(mockSupportTransactions));
    } catch (e) {
      console.warn('Could not save mock support transactions to localStorage:', e);
    }
  }, [mockSupportTransactions]);

  // Active Modals
  const [selectedMonumentModal, setSelectedMonumentModal] = useState<Monument | null>(null);
  const [active3DMonument, setActive3DMonument] = useState<Monument | null>(null);
  const [quizMonument, setQuizMonument] = useState<Monument | null>(null);
  const [showApiStatusModal, setShowApiStatusModal] = useState<boolean>(false);
  const [showSettingsModal, setShowSettingsModal] = useState<boolean>(false);
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [showOfflineModal, setShowOfflineModal] = useState<boolean>(false);

  // Update Exchange Rates on mount
  useEffect(() => {
    updateExchangeRates();
  }, []);

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...newSettings };
      try { localStorage.setItem('echoroots_settings', JSON.stringify(updated)); } catch (e) {}
      return updated;
    });
  };

  const handleSetUser = (newUser: UserAuthProfile) => {
    setUser(newUser);
    try { localStorage.setItem('echoroots_user', JSON.stringify(newUser)); } catch (e) {}
  };

  const handleToggleSaveMonument = (id: string) => {
    setSavedMonumentIds((prev) => {
      const isSaved = prev.includes(id);
      return isSaved ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const handleSaveItinerary = (itinerary: TripItinerary) => {
    setSavedItineraries((prev) => [...prev, itinerary]);
    showToast(t['itinerarySavedToast'] || 'Itinerary saved to My Journey!');
  };

  const handleDeleteItinerary = (id: string) => {
    setSavedItineraries((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCompleteQuiz = (monumentId: string, score: number) => {
    setCompletedQuizzes((prev) => {
      const prevScore = prev[monumentId] || 0;
      const bestScore = Math.max(prevScore, score);
      return { ...prev, [monumentId]: bestScore };
    });
  };

  return (
    <div
      className={`min-h-screen font-sans selection:bg-[#C46A4A] selection:text-white relative overflow-x-hidden transition-colors duration-500 ${
        settings.isDarkMode ? 'text-[#F5EDE4]' : 'text-[#2C2420]'
      }`}
    >
      {/* Animated Monument Background Slide Deck (Translucent under glass layers) */}
      <BackgroundSlideDeck isDarkMode={settings.isDarkMode} />

      {/* 3D Living Background Canvas (Particles & Root lines floating over slides) */}
      <Hero3DCanvas />

      {/* 9-Scene Cinematic 3D Intro Sequence */}
      {showIntro && <IntroSequence onComplete={() => setShowIntro(false)} language={settings.language} />}

      {/* HOMEPAGE ROUTE - FULL-BLEED CINEMATIC HERITAGE LANDING */}
      {activeView === 'home' ? (
        <CinematicHomeHero
          setActiveView={setActiveView}
          language={settings.language}
          setLanguage={(l) => updateSettings({ language: l })}
        />
      ) : (
        <>
          {/* Main Navbar for Internal Pages */}
          <Navbar
            activeView={activeView}
            setActiveView={(v) => {
              if (v === 'settings') {
                setShowSettingsModal(true);
              } else {
                setActiveView(v);
              }
            }}
            language={settings.language}
            setLanguage={(l) => updateSettings({ language: l })}
            currency={settings.currency}
            setCurrency={(c) => updateSettings({ currency: c })}
            isDarkMode={settings.isDarkMode}
            setIsDarkMode={(dark) => updateSettings({ isDarkMode: dark })}
            onOpenApiStatus={() => setShowApiStatusModal(true)}
            onOpenOfflinePack={() => setActiveView('offline_maps')}
            onReplayIntro={() => setShowIntro(true)}
            user={user}
          />

          {/* Persistent Fixed Liquid Glass Sidebar (Anchored Directly to Browser Viewport Window) */}
          <Sidebar
            activeView={activeView}
            setActiveView={(v) => {
              if (v === 'settings') {
                setShowSettingsModal(true);
              } else {
                setActiveView(v);
              }
            }}
            savedCount={savedMonumentIds.length}
            isDarkMode={settings.isDarkMode}
            language={settings.language}
            collapsed={isSidebarCollapsed}
            setCollapsed={setIsSidebarCollapsed}
          />

          {/* App Body Container for Internal Views */}
          <div className="relative z-10 w-full pt-4 pb-8">
            {/* Main Content Stage */}
            <main className={`flex-1 w-full transition-all duration-300 ease-in-out ${
              isSidebarCollapsed ? 'lg:pl-24' : 'lg:pl-72'
            }`}>
              <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-300">
                <React.Suspense fallback={<ViewLoadingFallback language={settings.language} />}>
                  {activeView === 'discover' && (
                    <HomeHero
                      setActiveView={setActiveView}
                      onSelectMonument={(m) => setSelectedMonumentModal(m)}
                      onOpen3D={(m) => setActive3DMonument(m)}
                      language={settings.language}
                      currency={settings.currency}
                      savedMonumentIds={savedMonumentIds}
                      onToggleSaveMonument={handleToggleSaveMonument}
                      isDarkMode={settings.isDarkMode}
                    />
                  )}

                  {activeView === 'explore_india' && (
                    <StateExplorer
                      onSelectMonument={(m) => setSelectedMonumentModal(m)}
                      isDarkMode={settings.isDarkMode}
                      language={settings.language}
                    />
                  )}

                  {activeView === 'scan' && (
                    <MonumentScanner
                      onMonumentIdentified={(m) => setSelectedMonumentModal(m)}
                      onOpen3D={(m) => setActive3DMonument(m)}
                      language={settings.language}
                      isDarkMode={settings.isDarkMode}
                    />
                  )}

                  {activeView === 'echo_ai' && (
                    <EchoAIAssistant
                      onSelectMonument={(m) => setSelectedMonumentModal(m)}
                      language={settings.language}
                      isDarkMode={settings.isDarkMode}
                      activeMonument={selectedMonumentModal}
                    />
                  )}

                  {activeView === 'plan_journey' && (
                    <JourneyPlanner
                      currency={settings.currency}
                      onSaveItinerary={handleSaveItinerary}
                      onSelectMonument={(m) => setSelectedMonumentModal(m)}
                      language={settings.language}
                    />
                  )}

                  {activeView === 'live_map' && (
                    <HeritageMap
                      onSelectMonument={(m) => setSelectedMonumentModal(m)}
                      onOpen3D={(m) => setActive3DMonument(m)}
                      currency={settings.currency}
                      onOpenOfflineMaps={() => setActiveView('offline_maps')}
                      onPlanJourney={() => setActiveView('plan_journey')}
                      onAskEcho={() => setActiveView('echo_ai')}
                      language={settings.language}
                    />
                  )}

                  {activeView === 'offline_maps' && (
                    <OfflineRoutesView
                      onSelectMonumentById={(monumentId) => {
                        const found = MONUMENTS_DATABASE.find((m) => m.id === monumentId);
                        if (found) setSelectedMonumentModal(found);
                      }}
                      language={settings.language}
                    />
                  )}

                  {activeView === 'weather' && (
                    <WeatherView isDarkMode={settings.isDarkMode} language={settings.language} />
                  )}

                  {activeView === 'my_journey' && (
                    <MyJourneyView
                      savedMonumentIds={savedMonumentIds}
                      savedItineraries={savedItineraries}
                      completedQuizzes={completedQuizzes}
                      mockSupportTransactions={mockSupportTransactions}
                      onSelectMonument={(m) => setSelectedMonumentModal(m)}
                      onToggleSaveMonument={handleToggleSaveMonument}
                      onDeleteItinerary={handleDeleteItinerary}
                      setActiveView={setActiveView}
                      currency={settings.currency}
                      language={settings.language}
                    />
                  )}

                  {activeView === 'living_voices' && (
                    <LivingVoicesView
                      language={settings.language}
                      onSelectMonument={(m) => setSelectedMonumentModal(m)}
                      onSupportArtisan={(story) => setActiveSupportStory(story)}
                    />
                  )}

                  {activeView === 'about' && (
                    <AboutView
                      key={settings.language}
                      setActiveView={setActiveView}
                      isDarkMode={settings.isDarkMode}
                      language={settings.language}
                    />
                  )}

                  {activeView === 'quiz' && (
                    <HeritageQuiz
                      monument={MONUMENTS_DATABASE[0]}
                      onCompleteQuiz={handleCompleteQuiz}
                      onClose={() => setActiveView('home')}
                      language={settings.language}
                    />
                  )}
                </React.Suspense>
              </div>
            </main>
          </div>
    </>
  )}

  {/* MODALS (Wrapped in Suspense) */}
  <React.Suspense fallback={null}>
    {/* Settings Modal */}
    <SettingsModal
      isOpen={showSettingsModal}
      onClose={() => setShowSettingsModal(false)}
      settings={settings}
      updateSettings={updateSettings}
    />

    {/* Auth Sign In / Sign Up Modal */}
    <AuthModal
      isOpen={showAuthModal}
      onClose={() => setShowAuthModal(false)}
      user={user}
      setUser={handleSetUser}
      isDarkMode={settings.isDarkMode}
      language={settings.language}
    />

    {/* 3D WebGL Monument Viewer Modal */}
    {active3DMonument && (
      <MonumentViewer3D
        monument={active3DMonument}
        onClose={() => setActive3DMonument(null)}
        onOpenQuiz={(m) => {
          setActive3DMonument(null);
          setQuizMonument(m);
        }}
        onAskEcho={() => {
          setActive3DMonument(null);
          setActiveView('echo_ai');
        }}
        language={settings.language}
      />
    )}

    {/* Deep Monument Detail Modal */}
    {selectedMonumentModal && (
      <MonumentDetailModal
        monument={selectedMonumentModal}
        onClose={() => setSelectedMonumentModal(null)}
        onOpen3D={(m) => {
          setSelectedMonumentModal(null);
          setActive3DMonument(m);
        }}
        onStartQuiz={(m) => {
          setSelectedMonumentModal(null);
          setQuizMonument(m);
        }}
        currency={settings.currency}
        language={settings.language}
        isDarkMode={settings.isDarkMode}
        onSupportArtisan={(story) => setActiveSupportStory(story)}
      />
    )}

    {/* Specific Quiz Modal */}
    {quizMonument && (
      <HeritageQuiz
        monument={quizMonument}
        onCompleteQuiz={handleCompleteQuiz}
        onClose={() => setQuizMonument(null)}
        language={settings.language}
      />
    )}

    {/* Developer API Connection Status Modal */}
    {showApiStatusModal && (
      <ApiStatusModal onClose={() => setShowApiStatusModal(false)} language={settings.language} />
    )}

    {/* Mock UPI Artisan Support Modal */}
    {activeSupportStory && (
      <MockUpiModal
        story={activeSupportStory}
        language={settings.language}
        onClose={() => setActiveSupportStory(null)}
        onSuccess={(tx) => {
          setMockSupportTransactions((prev) => [tx, ...prev]);
          showToast(`${t['supportSentToArtisan'] || 'Support sent to'} ${tx.artisanName}! (${t['demoPayment'] || 'Demo Payment'})`);
        }}
      />
    )}

    {/* Offline Maps Modal */}
    <OfflineRoutesModal
      isOpen={showOfflineModal}
      onClose={() => setShowOfflineModal(false)}
      onSelectMonumentById={(monumentId) => {
        const found = MONUMENTS_DATABASE.find((m) => m.id === monumentId);
        if (found) setSelectedMonumentModal(found);
      }}
      language={settings.language}
    />
  </React.Suspense>

  {/* Floating Toast Notification */}
  {toastMessage && (
    <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-[#C46A4A] text-white font-bold text-xs shadow-2xl animate-bounce flex items-center gap-2 border border-white/20">
      <span>✨</span>
      <span>{toastMessage}</span>
    </div>
  )}
</div>
  );
};

export default App;
