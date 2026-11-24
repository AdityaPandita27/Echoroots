import React, { useState, useEffect } from 'react';
import { CulturalStory, LanguageCode, MockSupportTransaction } from '../../types';
import { useTranslation } from '../../hooks/useTranslation';
import { getLocalizedArtisanName } from '../../data/artisanTranslations';

interface MockUpiModalProps {
  story: CulturalStory;
  language?: LanguageCode;
  onClose: () => void;
  onSuccess: (transaction: MockSupportTransaction) => void;
}

export const MockUpiModal: React.FC<MockUpiModalProps> = ({
  story,
  language = 'en',
  onClose,
  onSuccess
}) => {
  const [selectedAmount, setSelectedAmount] = useState<number>(250);
  const [customAmountStr, setCustomAmountStr] = useState<string>('250');
  const [step, setStep] = useState<'select' | 'processing' | 'success'>('select');
  const [processingMessageIdx, setProcessingMessageIdx] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [completedTx, setCompletedTx] = useState<MockSupportTransaction | null>(null);
  const t = useTranslation(language);

  const mockUpiId = story.mockUpiId || `${story.speaker.toLowerCase().replace(/[^a-z]/g, '')}.demo@echoroots`;
  const getLocalized = (field: Record<LanguageCode, string>) => field[language] || field['en'] || '';

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && step !== 'processing') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, step]);

  const presetAmounts = [100, 250, 500];

  const handleSelectPreset = (amt: number) => {
    setSelectedAmount(amt);
    setCustomAmountStr(amt.toString());
    setErrorMsg(null);
  };

  const handleCustomAmountChange = (val: string) => {
    setCustomAmountStr(val);
    const parsed = parseFloat(val);
    if (!isNaN(parsed) && parsed > 0) {
      setSelectedAmount(parsed);
      setErrorMsg(null);
    }
  };

  const handleStartPayment = () => {
    const numAmt = parseFloat(customAmountStr);
    if (isNaN(numAmt) || numAmt <= 0) {
      setErrorMsg(t['invalidAmountError'] || 'Please enter a valid amount greater than ₹0.');
      return;
    }

    setStep('processing');
    setProcessingMessageIdx(0);

    // Simulate multi-step UPI processing
    setTimeout(() => {
      setProcessingMessageIdx(1);
    }, 600);

    setTimeout(() => {
      setProcessingMessageIdx(2);
    }, 1200);

    setTimeout(() => {
      const mockRandomId = Math.floor(1000 + Math.random() * 9000);
      const todayStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
      const txId = `MOCK-UPI-${todayStr}-${mockRandomId}`;

      const newTx: MockSupportTransaction = {
        id: 'tx-' + Date.now(),
        artisanId: story.id,
        artisanName: story.speaker,
        craft: getLocalized(story.role),
        amount: numAmt,
        timestamp: new Date().toLocaleDateString(),
        status: 'mock-success',
        transactionId: txId
      };

      setCompletedTx(newTx);
      setStep('success');
      onSuccess(newTx);
    }, 1800);
  };

  const processingMessages = [
    t['connectingDemoUpi'] || 'Connecting to demo UPI...',
    t['verifyingDemoTx'] || 'Verifying demo transaction...',
    t['processingSupportTx'] || 'Processing support transfer...'
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${t['mockPaymentBadge'] || 'DEMO UPI PAYMENT'} - ${story.speaker}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md animate-fade-in"
    >
      <div className="relative w-full max-w-md p-6 sm:p-8 rounded-[2rem] bg-[#FAF8F4] dark:bg-[#1E1B18] border-2 border-[#C46A4A] shadow-[0_0_50px_rgba(196,106,74,0.3)] text-[#2C2420] dark:text-[#F5EDE4] space-y-6">
        {/* Top Header */}
        <div className="flex justify-between items-center pb-3 border-b border-[#C46A4A]/20">
          <div className="flex items-center gap-2">
            <span className="text-xl">💳</span>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#7A9E7E] dark:text-[#8FB393]">
                {t['mockPaymentBadge'] || 'DEMO UPI PAYMENT'}
              </div>
              <h3 className="font-bold text-base sm:text-lg">{getLocalizedArtisanName(story.speaker, language)}</h3>
            </div>
          </div>
          {step !== 'processing' && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="w-8 h-8 rounded-full bg-[#C46A4A]/10 border border-[#C46A4A]/30 flex items-center justify-center text-xs hover:bg-[#C46A4A] hover:text-white transition-colors cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>

        {/* DEMO DISCLAIMER BANNER */}
        <div className="p-3 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-center space-y-0.5">
          <div className="text-[10px] uppercase font-bold tracking-widest">
            ⚠️ {t['demoNoRealMoneyWarning'] || 'DEMO PAYMENT — NO REAL MONEY WILL BE TRANSFERRED'}
          </div>
        </div>

        {/* STEP 1: SELECT AMOUNT */}
        {step === 'select' && (
          <div className="space-y-5">
            {/* Artisan Details */}
            <div className="p-3 rounded-xl bg-[#C46A4A]/8 border border-[#C46A4A]/15 text-xs space-y-1">
              <div className="text-[#C46A4A] font-semibold">
                🎨 {getLocalized(story.role)} ({story.region})
              </div>
              <div className="text-[11px] opacity-75 font-mono">
                {t['mockUpiIdLabel'] || 'MOCK UPI VPA'}: <span className="font-bold">{mockUpiId}</span>
              </div>
            </div>

            {/* Preset Amount Chips */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#C46A4A] uppercase tracking-wider">
                {t['selectSupportAmount'] || 'SELECT SUPPORT AMOUNT'}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {presetAmounts.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => handleSelectPreset(amt)}
                    className={`py-3 rounded-2xl border text-center font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer min-h-[44px] ${
                      selectedAmount === amt && customAmountStr === amt.toString()
                        ? 'bg-[#C46A4A] text-white border-[#C46A4A] shadow-md'
                        : 'bg-white dark:bg-[#2C2420] border-[#C46A4A]/20 hover:border-[#C46A4A]'
                    }`}
                  >
                    ₹{amt}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Amount Input */}
            <div className="space-y-1.5">
              <label htmlFor="customAmountInput" className="block text-xs font-semibold opacity-80">
                {t['customAmountLabel'] || 'CUSTOM AMOUNT (₹)'}
              </label>
              <input
                id="customAmountInput"
                type="number"
                min="1"
                value={customAmountStr}
                onChange={(e) => handleCustomAmountChange(e.target.value)}
                placeholder="Enter amount in ₹..."
                className="w-full px-4 py-3 rounded-2xl border text-sm font-bold bg-white dark:bg-[#2C2420] border-[#C46A4A]/20 focus:outline-none focus:border-[#C46A4A]"
              />
              {errorMsg && (
                <div className="text-xs text-rose-500 font-semibold">{errorMsg}</div>
              )}
            </div>

            {/* Support Action Button */}
            <button
              type="button"
              onClick={handleStartPayment}
              className="w-full er-pill-btn justify-center min-h-[48px]"
            >
              {t['paySupportBtn'] || '💖 PAY & SUPPORT ARTISAN'}
            </button>
          </div>
        )}

        {/* STEP 2: PROCESSING STATE */}
        {step === 'processing' && (
          <div className="py-8 text-center space-y-4 animate-pulse">
            <div className="text-4xl animate-spin">🔄</div>
            <h4 className="font-bold text-base text-[#C46A4A]">
              {processingMessages[processingMessageIdx]}
            </h4>
            <p className="text-xs text-[#2C2420]/60 dark:text-[#F5EDE4]/60">
              Simulating secure UPI transaction payload...
            </p>
          </div>
        )}

        {/* STEP 3: SUCCESS STATE */}
        {step === 'success' && completedTx && (
          <div className="text-center py-4 space-y-5 animate-fade-in">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#7A9E7E]/20 border-2 border-[#7A9E7E] flex items-center justify-center text-3xl">
              ✓
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-bold text-[#7A9E7E] dark:text-[#8FB393]">
                {t['supportSentSuccess'] || 'Support Sent Successfully!'}
              </h3>
              <div className="text-3xl font-bold text-[#C46A4A]">
                ₹{completedTx.amount}
              </div>
              <p className="text-xs font-semibold">
                to {completedTx.artisanName} ({completedTx.craft})
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[#7A9E7E]/10 border border-[#7A9E7E]/30 text-xs font-mono space-y-0.5">
              <div className="text-[10px] text-[#7A9E7E] font-bold">
                {t['transactionIdLabel'] || 'TRANSACTION ID'}
              </div>
              <div className="font-bold text-[#2C2420] dark:text-[#F5EDE4]">
                {completedTx.transactionId}
              </div>
            </div>

            <p className="text-[11px] italic text-[#2C2420]/70 dark:text-[#F5EDE4]/70">
              {t['demoTxCompletedDesc'] || 'Demo transaction completed successfully. No real money was transferred.'}
            </p>

            <button
              type="button"
              onClick={onClose}
              className="w-full er-pill-btn-green justify-center min-h-[44px]"
            >
              {t['closeAndReturn'] || 'CLOSE & RETURN TO APP'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
