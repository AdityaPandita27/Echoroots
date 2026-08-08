import React from 'react';
import { AppSettings } from '../../types';
import { LANGUAGES } from '../../data/translations';
import { CURRENCIES } from '../../services/currencyService';
import { useTranslation } from '../../hooks/useTranslation';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  updateSettings
}) => {
  const t = useTranslation(settings.language);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-2xl animate-fade-in">
      <div className="relative w-full max-w-xl p-6 sm:p-8 rounded-[2rem] bg-[#FAF8F4]/95 dark:bg-[#1E1B18]/95 border border-[#C46A4A]/25 shadow-[0_20px_60px_rgba(0,0,0,0.4)] text-[#2C2420] dark:text-[#F5EDE4] transition-all duration-300">
        {/* Header */}
        <div className="flex justify-between items-center pb-4 mb-6 border-b border-[#C46A4A]/20">
          <div className="flex items-center gap-3">
            <span className="text-2xl">⚙️</span>
            <div>
              <h2 className="text-xl font-bold tracking-wide">
                {t['appSettingsTitle'] || 'APPLICATION SETTINGS'}
              </h2>
              <p className="text-xs opacity-70 uppercase font-semibold text-[#C46A4A]">
                {t['appSettingsSubtitle'] || 'Customize Theme, Display, Audio & Cursor'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#C46A4A]/10 border border-[#C46A4A]/25 flex items-center justify-center text-sm font-bold hover:bg-[#C46A4A] hover:text-white transition-all cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Controls Body */}
        <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-1 scrollbar-none">
          {/* 1. Light Mode vs Dark Mode Toggle */}
          <div className="p-4 rounded-3xl bg-[#C46A4A]/10 border border-[#C46A4A]/20 flex items-center justify-between">
            <div>
              <div className="text-sm font-bold flex items-center gap-2">
                <span>{settings.isDarkMode ? '🌙' : '☀️'}</span>
                <span>{settings.isDarkMode ? (t['darkTerracottaMode'] || 'Dark Terracotta Mode') : (t['warmCreamMode'] || 'Warm Cream Mode')}</span>
              </div>
              <p className="text-xs opacity-75 mt-0.5">
                {settings.isDarkMode
                  ? (t['switchToLightDesc'] || 'Switch to warm cream liquid glass visual aesthetic')
                  : (t['switchToDarkDesc'] || 'Switch to dark terracotta luxury liquid glass aesthetic')}
              </p>
            </div>

            <button
              onClick={() => updateSettings({ isDarkMode: !settings.isDarkMode })}
              className="er-pill-btn text-xs"
            >
              {settings.isDarkMode ? (t['enableLightMode'] || 'ENABLE LIGHT MODE') : (t['switchToDarkMode'] || 'SWITCH TO DARK MODE')}
            </button>
          </div>

          {/* 2. Brightness Slider */}
          <div className="p-4 rounded-3xl bg-[#C46A4A]/10 border border-[#C46A4A]/20 space-y-2">
            <div className="flex justify-between items-center text-sm font-bold">
              <span className="flex items-center gap-2">
                <span>💡</span>
                <span>{t['brightnessControl'] || 'Screen Brightness Control'}</span>
              </span>
              <span className="font-bold text-[#C46A4A]">
                {Math.round(settings.brightness * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="0.5"
              max="1.5"
              step="0.05"
              value={settings.brightness}
              onChange={(e) => updateSettings({ brightness: parseFloat(e.target.value) })}
              className="w-full accent-[#C46A4A] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] opacity-60">
              <span>50% ({t['dim'] || 'Dim'})</span>
              <span>100% ({t['normal'] || 'Normal'})</span>
              <span>150% ({t['vibrant'] || 'Vibrant'})</span>
            </div>
          </div>

          {/* 3. Indian Flag Glowing Cursor Toggle */}
          <div className="p-4 rounded-3xl bg-[#C46A4A]/10 border border-[#C46A4A]/20 flex items-center justify-between">
            <div>
              <div className="text-sm font-bold flex items-center gap-2">
                <span>🇮🇳</span>
                <span>{t['tricolorCursorTitle'] || 'Indian Flag Tricolor Glowing Cursor'}</span>
              </div>
              <p className="text-xs opacity-75 mt-0.5">
                {t['tricolorCursorDesc'] || 'Enable glowing saffron, white & green Ashoka Chakra cursor trail'}
              </p>
            </div>

            <button
              onClick={() => updateSettings({ tricolorCursorEnabled: !settings.tricolorCursorEnabled })}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                settings.tricolorCursorEnabled
                  ? 'bg-[#C46A4A] text-white shadow-md'
                  : 'bg-stone-300 dark:bg-stone-800 text-stone-700 dark:text-stone-300'
              }`}
            >
              {settings.tricolorCursorEnabled ? (t['activeState'] || 'ACTIVE') : (t['disabledState'] || 'DISABLED')}
            </button>
          </div>

          {/* 4. Audio Volume Slider */}
          <div className="p-4 rounded-3xl bg-[#C46A4A]/10 border border-[#C46A4A]/20 space-y-2">
            <div className="flex justify-between items-center text-sm font-bold">
              <span className="flex items-center gap-2">
                <span>🔊</span>
                <span>{t['audioVolumeTitle'] || 'Living Voices Chants & Audio Volume'}</span>
              </span>
              <span className="font-bold text-[#C46A4A]">
                {Math.round(settings.audioVolume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={settings.audioVolume}
              onChange={(e) => updateSettings({ audioVolume: parseFloat(e.target.value) })}
              className="w-full accent-[#C46A4A] cursor-pointer"
            />
          </div>

          {/* 5. Language & Currency Quick Pickers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-3xl bg-[#C46A4A]/10 border border-[#C46A4A]/20 space-y-2">
              <label className="text-xs font-bold uppercase opacity-80 block">
                {t['primaryLanguageLabel'] || 'Primary Language'}
              </label>
              <select
                value={settings.language}
                onChange={(e) => updateSettings({ language: e.target.value as any })}
                className="w-full p-3 rounded-2xl bg-[#C46A4A]/10 border border-[#C46A4A]/30 text-xs font-bold cursor-pointer focus:outline-none"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code} className="bg-[#1E1B18] text-white">
                    {l.flag} {l.nativeName} ({l.name})
                  </option>
                ))}
              </select>
            </div>

            <div className="p-4 rounded-3xl bg-[#C46A4A]/10 border border-[#C46A4A]/20 space-y-2">
              <label className="text-xs font-bold uppercase opacity-80 block">
                {t['displayCurrencyLabel'] || 'Display Currency'}
              </label>
              <select
                value={settings.currency}
                onChange={(e) => updateSettings({ currency: e.target.value as any })}
                className="w-full p-3 rounded-2xl bg-[#C46A4A]/10 border border-[#C46A4A]/30 text-xs font-bold cursor-pointer focus:outline-none"
              >
                {Object.values(CURRENCIES).map((c) => (
                  <option key={c.code} value={c.code} className="bg-[#1E1B18] text-white">
                    {c.flag} {c.symbol} {c.code} - {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 mt-6 border-t border-[#C46A4A]/20 flex justify-end">
          <button
            onClick={onClose}
            className="er-pill-btn text-xs"
          >
            {t['savePreferencesBtn'] || 'SAVE PREFERENCES'}
          </button>
        </div>
      </div>
    </div>
  );
};
