import React from 'react';
import { OfflineRoutesView } from '../views/OfflineRoutesView';
import { LanguageCode } from '../../types';

interface OfflineRoutesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMonumentById?: (monumentId: string) => void;
  initialRouteId?: string;
  language?: LanguageCode;
}

export const OfflineRoutesModal: React.FC<OfflineRoutesModalProps> = ({
  isOpen,
  onClose,
  onSelectMonumentById,
  initialRouteId,
  language
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-2xl animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-5xl my-8 p-6 sm:p-8 rounded-[2.5rem] bg-[#FAF8F4] dark:bg-[#1E1B18] border border-[#C46A4A]/20 shadow-[0_25px_70px_rgba(0,0,0,0.5)] text-[#2C2420] dark:text-[#F5EDE4]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-full bg-[#C46A4A]/10 border border-[#C46A4A]/20 text-[#C46A4A] flex items-center justify-center text-sm hover:bg-[#C46A4A] hover:text-white transition-all cursor-pointer z-10"
        >
          ✕
        </button>

        <OfflineRoutesView
          onSelectMonumentById={(id) => {
            if (onSelectMonumentById) onSelectMonumentById(id);
            onClose();
          }}
          initialRouteId={initialRouteId}
          language={language}
        />
      </div>
    </div>
  );
};
