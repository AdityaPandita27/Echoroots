import React from 'react';
import { ViewMode, LanguageCode } from '../../types';
import { Sparkles, Heart } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';

interface FooterProps {
  setActiveView: (view: ViewMode) => void;
  language?: LanguageCode;
}

export const Footer: React.FC<FooterProps> = ({ setActiveView, language = 'en' }) => {
  const techBadges = ['WebAR', 'React', 'UPI', 'i18n', 'Edge CDN'];
  const t = useTranslation(language);

  return (
    <footer className="w-full bg-[#FAF8F4] border-t border-[#C46A4A]/10 text-[#2C2420] pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Left Column: Brand & Description */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#C46A4A] to-[#D4845E] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-[#2C2420]">
                {t['appName'] || (language === 'hi' ? 'इकोरूट्स' : 'EchoRoots')}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#2C2420]/60 leading-relaxed max-w-sm">
              {t['footerDesc'] || "Preserving India's 5,000-year-cultural heritage through immersive augmented reality — accessible to every citizen, in every language."}
            </p>

            {/* Tech Stack Badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              {techBadges.map((badge) => (
                <span
                  key={badge}
                  className="px-2.5 py-1 rounded-lg bg-[#C46A4A]/8 border border-[#C46A4A]/12 text-[10px] font-semibold text-[#C46A4A]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Middle Column: Explore Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold text-[#C46A4A] uppercase tracking-widest">
              {t['exploreUpper'] || 'EXPLORE'}
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-[#2C2420]/70">
              <li>
                <button
                  onClick={() => setActiveView('scan')}
                  className="hover:text-[#C46A4A] transition-colors duration-280 cursor-pointer"
                >
                  {t['arExperience'] || 'AR Experience'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('live_map')}
                  className="hover:text-[#C46A4A] transition-colors duration-280 cursor-pointer"
                >
                  {t['liveMap'] || 'Heritage Map'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('living_voices')}
                  className="hover:text-[#C46A4A] transition-colors duration-280 cursor-pointer"
                >
                  {t['stories'] || 'Stories'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('about')}
                  className="hover:text-[#C46A4A] transition-colors duration-280 cursor-pointer"
                >
                  {t['aboutEchoRoots'] || t['aboutEchoGuide'] || t['about'] || (language === 'hi' ? 'इकोरूट्स के बारे में' : 'About EchoRoots')}
                </button>
              </li>
            </ul>
          </div>

          {/* Right Column: Mission */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-extrabold text-[#C46A4A] uppercase tracking-widest">
              {t['missionUpper'] || 'MISSION'}
            </h4>
            <p className="text-xs sm:text-sm text-[#2C2420]/60 leading-relaxed">
              {t['footerMissionText'] || 'Making heritage accessible to every Indian citizen through technology that honours tradition.'}
            </p>

            <div className="pt-2">
              <span className="er-badge er-badge-green">
                <span className="w-2 h-2 rounded-full bg-[#7A9E7E] animate-pulse" />
                <span>{t['prototypeActive'] || 'Prototype Active'}</span>
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Bar Divider & Copyright */}
        <div className="pt-8 border-t border-[#C46A4A]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#2C2420]/50">
          <div className="flex items-center gap-1">
            <span>{t['copyrightBuiltWith'] || (language === 'hi' ? '© 2025 इकोरूट्स. निर्मित' : '© 2025 EchoRoots. Built with')}</span>
            <Heart className="w-3.5 h-3.5 text-[#C46A4A] fill-[#C46A4A]" />
            <span>{t['forIndiasHeritage'] || "for India's heritage."}</span>
          </div>

          <div className="opacity-75">
            <span>{t['prototypeNoPayments'] || 'Prototype. No real payments processed.'}</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
