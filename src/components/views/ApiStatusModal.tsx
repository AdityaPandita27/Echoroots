import React, { useEffect, useState } from 'react';
import { ApiServiceStatus, LanguageCode } from '../../types';
import { checkApiServicesStatus } from '../../services/apiStatusService';
import { useTranslation } from '../../hooks/useTranslation';

interface ApiStatusModalProps {
  onClose: () => void;
  language?: LanguageCode;
}

export const ApiStatusModal: React.FC<ApiStatusModalProps> = ({ onClose, language = 'en' }) => {
  const [status, setStatus] = useState<ApiServiceStatus | null>(null);
  const t = useTranslation(language);

  useEffect(() => {
    checkApiServicesStatus().then(setStatus);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-xl p-6 sm:p-8 rounded-[2rem] bg-[#FAF8F4] dark:bg-[#1E1B18] border-2 border-[#C46A4A] shadow-[0_0_50px_rgba(196,106,74,0.3)] text-[#2C2420] dark:text-[#F5EDE4] space-y-6">
        <div className="flex justify-between items-center pb-3 border-b border-[#C46A4A]/20">
          <div className="flex items-center gap-2">
            <span className="text-xl">⚡</span>
            <div>
              <h3 className="font-bold text-lg">{t['apiStatusTitle'] || 'SYSTEM API CONNECTION STATUS'}</h3>
              <div className="text-[10px] font-semibold text-[#C46A4A]">{t['apiStatusSubtitle'] || 'ECHOGUIDE CORE ENGINE'}</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#C46A4A]/10 border border-[#C46A4A]/30 flex items-center justify-center text-xs hover:bg-[#C46A4A] hover:text-white transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {!status ? (
          <div className="p-8 text-center text-xs text-[#C46A4A] font-semibold animate-pulse">
            {t['checkingApiConnections'] || 'CHECKING SERVER & EXTERNAL API CONNECTIONS...'}
          </div>
        ) : (
          <div className="space-y-3">
            {[
              { key: 'weatherApi', title: 'Live Weather API', data: status.weatherApi },
              { key: 'mapsApi', title: 'Interactive Map API', data: status.mapsApi },
              { key: 'echoAiApi', title: 'Echo Gemini 3.6 Flash AI', data: status.echoAiApi },
              { key: 'visionApi', title: 'Gemini Vision Camera AI', data: status.visionApi },
              { key: 'exchangeRateApi', title: '10-Currency Exchange Rates', data: status.exchangeRateApi }
            ].map((item) => (
              <div
                key={item.key}
                className="p-4 rounded-2xl bg-[#FAF8F4] dark:bg-[#2C2420] border border-[#C46A4A]/15 flex justify-between items-center gap-3 text-xs shadow-sm"
              >
                <div>
                  <div className="font-bold text-sm">{item.title}</div>
                  <div className="text-[10px] text-[#7A9E7E] font-semibold">{item.data.provider}</div>
                  <div className="text-[11px] opacity-70 mt-0.5">{item.data.message}</div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`w-3 h-3 rounded-full ${
                      item.data.connected ? 'bg-[#7A9E7E] animate-pulse' : 'bg-amber-500'
                    }`}
                  />
                  <span className="text-[10px] font-bold uppercase text-[#7A9E7E]">
                    {item.data.connected ? (t['onlineStatus'] || 'ONLINE') : (t['fallbackStatus'] || 'FALLBACK')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        <button
          onClick={onClose}
          className="w-full er-pill-btn justify-center"
        >
          {t['closeStatusMonitor'] || 'CLOSE STATUS MONITOR'}
        </button>
      </div>
    </div>
  );
};
