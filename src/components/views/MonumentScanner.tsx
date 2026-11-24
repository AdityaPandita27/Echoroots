import React, { useState, useRef, useEffect } from 'react';
import { Monument, LanguageCode } from '../../types';
import { scanMonumentImage, ScanResult } from '../../services/visionService';
import { MONUMENTS_DATABASE, getLocalizedMonument } from '../../data/monumentsData';
import { useTranslation } from '../../hooks/useTranslation';
import { ImageWithFallback } from '../common/ImageWithFallback';

type CameraState = 'idle' | 'requesting' | 'active' | 'denied' | 'no_device' | 'in_use' | 'insecure' | 'unsupported' | 'error';

interface MonumentScannerProps {
  onMonumentIdentified: (monument: Monument) => void;
  onOpen3D: (monument: Monument) => void;
  language?: LanguageCode;
  isDarkMode?: boolean;
}

export const MonumentScanner: React.FC<MonumentScannerProps> = ({
  onMonumentIdentified,
  onOpen3D,
  language = 'en',
  isDarkMode = true
}) => {
  const [cameraState, setCameraState] = useState<CameraState>('idle');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const activeStreamRef = useRef<MediaStream | null>(null);
  const t = useTranslation(language);

  // Stop camera tracks cleanly
  const stopCamera = () => {
    if (activeStreamRef.current) {
      activeStreamRef.current.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch (e) {
          console.warn('Track stop error:', e);
        }
      });
      activeStreamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraState('idle');
  };

  // Cleanup on unmount or view change
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const identifiedMonument = React.useMemo(() => {
    return scanResult?.monument ? getLocalizedMonument(scanResult.monument, language) : null;
  }, [scanResult?.monument, language]);

  // Attach MediaStream to video element when camera becomes active
  useEffect(() => {
    if (cameraState === 'active' && videoRef.current && activeStreamRef.current) {
      videoRef.current.srcObject = activeStreamRef.current;
      videoRef.current.play().catch((e) => {
        console.warn('Video auto-play warning:', e);
      });
    }
  }, [cameraState]);

  // Start Live Camera with fallback constraints & exact error diagnosis
  const startCamera = async () => {
    stopCamera();
    setUploadError(null);
    setScanResult(null);

    // 1. Check secure context
    if (typeof window !== 'undefined' && window.isSecureContext === false) {
      console.error('[EchoRoots Camera Diagnostic]', {
        isSecureContext: false,
        hasMediaDevices: !!(navigator && navigator.mediaDevices),
        error: 'Insecure Context (HTTP)'
      });
      setCameraState('insecure');
      return;
    }

    // 2. Check getUserMedia API support
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      console.error('[EchoRoots Camera Diagnostic]', {
        isSecureContext: window.isSecureContext,
        hasMediaDevices: !!(navigator && navigator.mediaDevices),
        hasGetUserMedia: !!(navigator && navigator.mediaDevices && navigator.mediaDevices.getUserMedia),
        error: 'getUserMedia API Unsupported'
      });
      setCameraState('unsupported');
      return;
    }

    setCameraState('requesting');

    // Primary constraint: ideal environment facing mode (falls back gracefully on desktop webcams)
    const primaryConstraints: MediaStreamConstraints = {
      video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } },
      audio: false
    };

    try {
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia(primaryConstraints);
      } catch (firstErr: any) {
        // Fallback constraint if ideal environment constraint failed
        if (firstErr.name === 'OverconstrainedError' || firstErr.name === 'NotFoundError') {
          console.warn('[EchoRoots Camera] Retrying with generic video constraint...');
          stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        } else {
          throw firstErr;
        }
      }

      activeStreamRef.current = stream;
      setCameraState('active');
    } catch (err: any) {
      const errName = err.name || 'UnknownError';
      const errMsg = err.message || '';

      console.error('[EchoRoots Camera Diagnostic]', {
        isSecureContext: window.isSecureContext,
        hasMediaDevices: !!navigator.mediaDevices,
        hasGetUserMedia: !!navigator.mediaDevices.getUserMedia,
        errorName: errName,
        errorMessage: errMsg
      });

      if (errName === 'NotAllowedError' || errName === 'PermissionDeniedError') {
        setCameraState('denied');
      } else if (errName === 'NotFoundError' || errName === 'DevicesNotFoundError') {
        setCameraState('no_device');
      } else if (errName === 'NotReadableError' || errName === 'TrackStartError') {
        setCameraState('in_use');
      } else {
        setCameraState('error');
      }
    }
  };

  // Capture Image from Live Camera Feed
  const handleCapturePhoto = () => {
    if (!videoRef.current) return;
    try {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth || 640;
      canvas.height = videoRef.current.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const base64 = canvas.toDataURL('image/jpeg', 0.9);
      setCapturedImage(base64);
      stopCamera();
      processVisionScan(base64);
    } catch (e) {
      console.error('Photo capture error:', e);
    }
  };

  // Handle File Upload with Validation
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError(t['invalidImageError'] || 'Please select a valid image file (JPEG, PNG, WebP) under 15MB.');
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setUploadError(t['invalidImageError'] || 'Please select a valid image file (JPEG, PNG, WebP) under 15MB.');
      return;
    }

    stopCamera();
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      setCapturedImage(base64);
      processVisionScan(base64);
    };
    reader.onerror = () => {
      setUploadError('Failed to read image file. Please try selecting another photograph.');
    };
    reader.readAsDataURL(file);
  };

  // Helper to convert any image URL to Base64 data string
  const imageUrlToBase64 = async (url: string): Promise<string> => {
    if (url.startsWith('data:image/')) return url;
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'Anonymous';
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || 800;
        canvas.height = img.naturalHeight || 600;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          resolve(canvas.toDataURL('image/jpeg', 0.9));
        } else {
          reject(new Error('Canvas context error'));
        }
      };
      img.onerror = (e) => reject(e);
      img.src = url;
    });
  };

  // Process Vision Scan
  const processVisionScan = async (imageInput: string) => {
    console.log('[SCAN DEBUG] Image received:', imageInput ? imageInput.slice(0, 40) + '...' : 'null');
    console.log('[SCAN DEBUG] Image payload type/length:', typeof imageInput, imageInput ? imageInput.length : 0);
    setIsAnalyzing(true);
    setScanResult(null);
    try {
      let base64 = imageInput;
      if (!imageInput.startsWith('data:image/')) {
        if (imageInput.startsWith('http://') || imageInput.startsWith('https://')) {
          base64 = imageInput;
        } else {
          try {
            base64 = await imageUrlToBase64(imageInput);
          } catch (e) {
            console.warn('[SCAN DEBUG] Could not convert image URL to base64:', e);
          }
        }
      }

      console.log('[SCAN DEBUG] Calling /api/scan with base64 length:', base64.length);
      const res = await scanMonumentImage(base64);
      setIsAnalyzing(false);
      setScanResult(res);
      console.log('[SCAN DEBUG] UI monument ID:', res?.monument?.id || 'UNKNOWN');
    } catch (err) {
      console.error('[SCAN DEBUG] Vision scan error:', err);
      setIsAnalyzing(false);
      setScanResult({
        identified: false,
        confidencePct: 0,
        aiNotes: 'Encountered error analyzing image features.'
      });
      console.log('[SCAN DEBUG] UI monument ID: UNKNOWN');
    }
  };

  const resetScanner = () => {
    stopCamera();
    setCapturedImage(null);
    setScanResult(null);
    setUploadError(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Header Banner */}
      <div className={`text-center p-6 sm:p-8 rounded-[2rem] border backdrop-blur-2xl transition-all shadow-xl ${
        isDarkMode
          ? 'bg-[#2C2420]/90 border-[#C46A4A]/20 shadow-[0_16px_40px_rgba(0,0,0,0.35)] text-[#F5EDE4]'
          : 'bg-[#FAF8F4]/95 border-[#C46A4A]/20 shadow-[0_10px_30px_rgba(196,106,74,0.12)] text-[#2C2420]'
      }`}>
        <div className="er-badge er-badge-terracotta mb-3">
          <span>📷</span>
          <span>{t['scannerHeaderTitle'] || 'HERITAGE VISION SCANNER'}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2">
          {t['identifyMonumentInstantly'] || 'Identify Any Monument Instantly'}
        </h1>
        <p className="text-xs sm:text-sm opacity-70 max-w-xl mx-auto leading-relaxed">
          {t['scannerHeaderSubtitle'] || 'Snap a live photo or upload an image of any Indian architectural site. Echo Vision AI recognizes the monument, era, and architectural details in real time.'}
        </p>
      </div>

      {/* Main Scanner Container */}
      <div className={`relative rounded-[2rem] border backdrop-blur-2xl overflow-hidden min-h-[380px] sm:min-h-[440px] flex flex-col items-center justify-center p-6 text-center transition-all shadow-2xl ${
        isDarkMode
          ? 'bg-[#1E1B18]/90 border-[#C46A4A]/20 text-[#F5EDE4]'
          : 'bg-[#FAF8F4] border-[#C46A4A]/15 text-[#2C2420]'
      }`}>
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(196,106,74,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(196,106,74,0.06)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        {/* Upload Error Banner */}
        {uploadError && (
          <div className="mb-4 p-3.5 rounded-2xl bg-amber-900/30 border border-amber-500/40 text-amber-200 text-xs font-medium max-w-md w-full animate-fade-in z-20">
            ⚠️ {uploadError}
          </div>
        )}

        {/* STATE 1: Camera Permission Requesting */}
        {cameraState === 'requesting' && (
          <div className="relative z-10 space-y-4 py-8 animate-fade-in">
            <div className="w-16 h-16 mx-auto rounded-full border-4 border-[#C46A4A] border-t-transparent animate-spin" />
            <p className="text-sm font-semibold text-[#C46A4A]">
              {t['cameraRequesting'] || 'Requesting camera access...'}
            </p>
          </div>
        )}

        {/* STATE 2: Camera Permission Denied Card */}
        {cameraState === 'denied' && (
          <div className="relative z-10 max-w-md w-full p-6 rounded-3xl bg-amber-950/40 border border-amber-500/30 text-center space-y-4 animate-fade-in">
            <div className="w-14 h-14 mx-auto rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-2xl">
              📷
            </div>
            <h3 className="text-base font-bold text-amber-200">
              {t['cameraDeniedTitle'] || 'Camera Access Permission Required'}
            </h3>
            <p className="text-xs text-amber-100/70 leading-relaxed">
              {t['cameraDeniedDesc'] || (language === 'hi' ? 'विरासत स्थलों को स्कैन करने के लिए इकोरूट्स को कैमरा एक्सेस की आवश्यकता है। कृपया अपनी ब्राउज़र सेटिंग्स में कैमरा अनुमति सक्षम करें और पुनः प्रयास करें।' : 'EchoRoots requires camera access to scan heritage sites. Please enable camera permission in your browser address bar settings and click Retry.')}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={startCamera}
                className="flex-1 py-2.5 px-4 rounded-full bg-amber-500 text-stone-950 text-xs font-extrabold hover:bg-amber-400 cursor-pointer transition-all"
              >
                {t['retryCameraBtn'] || '🔄 RETRY CAMERA ACCESS'}
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 py-2.5 px-4 rounded-full bg-[#2C2420] border border-amber-500/30 text-amber-200 text-xs font-bold hover:bg-amber-900/40 cursor-pointer transition-all"
              >
                {t['uploadInsteadBtn'] || '📁 UPLOAD AN IMAGE INSTEAD'}
              </button>
            </div>
          </div>
        )}

        {/* STATE 3: No Camera Device Found */}
        {cameraState === 'no_device' && (
          <div className="relative z-10 max-w-md w-full p-6 rounded-3xl bg-[#2C2420] border border-[#C46A4A]/30 text-center space-y-4 animate-fade-in">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#C46A4A]/10 border border-[#C46A4A]/30 flex items-center justify-center text-2xl">
              🚫
            </div>
            <h3 className="text-base font-bold text-[#F5EDE4]">
              {t['cameraNoDeviceTitle'] || 'No Camera Device Found'}
            </h3>
            <p className="text-xs text-[#F5EDE4]/70 leading-relaxed">
              {t['cameraNoDeviceDesc'] || 'No camera hardware was detected on your device. You can upload any monument photograph instead!'}
            </p>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="er-pill-btn-green w-full py-3"
            >
              {t['uploadInsteadBtn'] || '📁 UPLOAD AN IMAGE INSTEAD'}
            </button>
          </div>
        )}

        {/* STATE 4: Camera Already In Use */}
        {cameraState === 'in_use' && (
          <div className="relative z-10 max-w-md w-full p-6 rounded-3xl bg-[#2C2420] border border-[#C46A4A]/30 text-center space-y-4 animate-fade-in">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#C46A4A]/10 border border-[#C46A4A]/30 flex items-center justify-center text-2xl">
              📹
            </div>
            <h3 className="text-base font-bold text-[#F5EDE4]">
              {t['cameraInUseTitle'] || 'Camera Already In Use'}
            </h3>
            <p className="text-xs text-[#F5EDE4]/70 leading-relaxed">
              {t['cameraInUseDesc'] || 'Your camera is currently being used by another application or browser tab. Please close other camera apps and click Retry.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={startCamera}
                className="flex-1 py-2.5 px-4 rounded-full bg-[#C46A4A] text-white text-xs font-bold hover:bg-[#B85838] cursor-pointer transition-all"
              >
                {t['retryCameraBtn'] || '🔄 RETRY CAMERA ACCESS'}
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 py-2.5 px-4 rounded-full bg-[#1E1B18] border border-[#C46A4A]/30 text-[#F5EDE4] text-xs font-bold hover:bg-[#2C2420] cursor-pointer transition-all"
              >
                {t['uploadInsteadBtn'] || '📁 UPLOAD AN IMAGE INSTEAD'}
              </button>
            </div>
          </div>
        )}

        {/* STATE 5: Insecure Context (HTTP) */}
        {cameraState === 'insecure' && (
          <div className="relative z-10 max-w-md w-full p-6 rounded-3xl bg-[#2C2420] border border-amber-500/30 text-center space-y-4 animate-fade-in">
            <div className="w-14 h-14 mx-auto rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-2xl">
              🔒
            </div>
            <h3 className="text-base font-bold text-amber-200">
              {t['cameraInsecureTitle'] || 'Secure Connection Required (HTTPS)'}
            </h3>
            <p className="text-xs text-amber-100/70 leading-relaxed">
              {t['cameraInsecureDesc'] || (language === 'hi' ? 'ब्राउज़र कैमरा एक्सेस को सुरक्षित कनेक्शन (HTTPS या localhost) तक सीमित करते हैं। कृपया HTTPS के माध्यम से इकोरूट्स तक पहुंचें या छवि अपलोड करें।' : 'Browsers restrict camera access to secure connections (HTTPS or localhost). Please access EchoRoots via HTTPS or use image upload.')}
            </p>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="er-pill-btn-green w-full py-3"
            >
              {t['uploadInsteadBtn'] || '📁 UPLOAD AN IMAGE INSTEAD'}
            </button>
          </div>
        )}

        {/* STATE 6: Browser Unsupported */}
        {cameraState === 'unsupported' && (
          <div className="relative z-10 max-w-md w-full p-6 rounded-3xl bg-[#2C2420] border border-[#C46A4A]/30 text-center space-y-4 animate-fade-in">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#C46A4A]/10 border border-[#C46A4A]/30 flex items-center justify-center text-2xl">
              🌐
            </div>
            <h3 className="text-base font-bold text-[#F5EDE4]">
              {t['cameraUnsupportedTitle'] || 'Browser Not Supported'}
            </h3>
            <p className="text-xs text-[#F5EDE4]/70 leading-relaxed">
              {t['cameraUnsupportedDesc'] || 'Your browser does not support live camera access. Please update your browser or use image upload.'}
            </p>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="er-pill-btn-green w-full py-3"
            >
              {t['uploadInsteadBtn'] || '📁 UPLOAD AN IMAGE INSTEAD'}
            </button>
          </div>
        )}

        {/* STATE 7: Unknown Camera Error */}
        {cameraState === 'error' && (
          <div className="relative z-10 max-w-md w-full p-6 rounded-3xl bg-[#2C2420] border border-amber-500/30 text-center space-y-4 animate-fade-in">
            <div className="w-14 h-14 mx-auto rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-2xl">
              ⚠️
            </div>
            <h3 className="text-base font-bold text-[#F5EDE4]">
              {t['cameraUnavailableTitle'] || 'Camera Error'}
            </h3>
            <p className="text-xs text-[#F5EDE4]/70 leading-relaxed">
              {t['cameraUnavailableDesc'] || 'Camera access encountered an unexpected error. You can upload any monument photograph instead!'}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={startCamera}
                className="flex-1 py-2.5 px-4 rounded-full bg-[#C46A4A] text-white text-xs font-bold hover:bg-[#B85838] cursor-pointer transition-all"
              >
                {t['retryCameraBtn'] || '🔄 RETRY CAMERA ACCESS'}
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 py-2.5 px-4 rounded-full bg-[#1E1B18] border border-[#C46A4A]/30 text-[#F5EDE4] text-xs font-bold hover:bg-[#2C2420] cursor-pointer transition-all"
              >
                {t['uploadInsteadBtn'] || '📁 UPLOAD AN IMAGE INSTEAD'}
              </button>
            </div>
          </div>
        )}

        {/* Live Camera View */}
        {cameraState === 'active' && (
          <div className="relative w-full max-w-xl h-72 sm:h-80 rounded-2xl overflow-hidden border-2 border-[#C46A4A] shadow-lg">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />

            {/* Laser Beam Animation Overlay */}
            <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#C46A4A] to-transparent shadow-[0_0_15px_#C46A4A] animate-pulse top-1/2 pointer-events-none" />

            <div className="absolute bottom-4 left-0 right-0 flex justify-center px-4">
              <button
                onClick={handleCapturePhoto}
                aria-label={t['capturePhoto'] || 'Capture photo'}
                className="er-pill-btn shadow-[0_0_20px_rgba(196,106,74,0.5)] cursor-pointer"
              >
                {t['capturePhoto'] || '📸 CAPTURE PHOTO'}
              </button>
            </div>
          </div>
        )}

        {/* Captured Photo Preview View */}
        {cameraState === 'idle' && capturedImage && (
          <div className="relative w-full max-w-md h-64 sm:h-72 rounded-2xl overflow-hidden border border-[#C46A4A]/40 mb-4 shadow-lg">
            <img src={capturedImage} alt="Captured monument preview" className="w-full h-full object-cover" />
            {isAnalyzing && (
              <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center p-4 space-y-3">
                <div className="w-12 h-12 rounded-full border-3 border-[#C46A4A] border-t-transparent animate-spin" />
                <div className="text-xs text-[#C46A4A] uppercase tracking-widest font-bold text-center">
                  {t['geminiAnalyzing'] || 'GEMINI VISION IS ANALYZING ARCHITECTURE...'}
                </div>
                <div className="text-[11px] text-white/60">{t['matchingHeritageSites'] || 'Matching against 34+ heritage sites'}</div>
              </div>
            )}
          </div>
        )}

        {/* Default Initial State (Idle without photo) */}
        {cameraState === 'idle' && !capturedImage && (
          <div className="relative z-10 max-w-xl space-y-6">
            <div className="w-20 h-20 mx-auto rounded-full bg-[#2C2420] border border-[#C46A4A]/40 flex items-center justify-center text-3xl shadow-[0_0_30px_rgba(196,106,74,0.2)]">
              📷
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={startCamera}
                aria-label={t['openLiveCamera'] || 'Open live camera'}
                className="er-pill-btn shadow-[0_0_20px_rgba(196,106,74,0.3)] cursor-pointer"
              >
                {t['openLiveCamera'] || '📷 OPEN LIVE CAMERA'}
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                aria-label={t['uploadImageBtn'] || 'Upload monument image'}
                className="er-pill-btn-green cursor-pointer"
              >
                {t['uploadImageBtn'] || '📁 UPLOAD ANY TEMPLE / MONUMENT IMAGE'}
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />

            {/* Quick Sample Photos */}
            <div className="pt-4 border-t border-[#C46A4A]/15 space-y-3">
              <span className="text-xs text-[#C46A4A] uppercase tracking-widest block font-bold">
                {t['orTestWithSample'] || 'OR TEST WITH SAMPLE MONUMENT & TEMPLE PHOTOS:'}
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                {['taj-mahal', 'kedarnath', 'khatu-shyam-ji'].map((id) => {
                  const rawM = MONUMENTS_DATABASE.find((item) => item.id === id);
                  if (!rawM) return null;
                  const m = getLocalizedMonument(rawM, language);
                  const sampleImageUrl = id === 'khatu-shyam-ji'
                    ? 'https://commons.wikimedia.org/wiki/Special:FilePath/Khatushyam_Ji_Temple.jpg?width=1200'
                    : m.imageUrl;
                  return (
                    <button
                      key={m.id}
                      onClick={() => {
                        stopCamera();
                        setCapturedImage(sampleImageUrl);
                        processVisionScan(sampleImageUrl);
                      }}
                      className="group relative h-20 rounded-xl overflow-hidden border border-[#C46A4A]/25 hover:border-[#7A9E7E] transition-all duration-280 cursor-pointer"
                      aria-label={`Test with ${m.name}`}
                    >
                      <ImageWithFallback
                        src={sampleImageUrl}
                        alt={m.name}
                        monumentName={m.name}
                        fallbackSrc={
                          id === 'khatu-shyam-ji'
                            ? m.imageUrl
                            : undefined
                        }
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B18]/80 via-[#1E1B18]/20 to-transparent flex items-end p-2">
                        <span className="text-[10px] font-bold text-white truncate">
                          {m.name}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Rescan / Reset Action Button */}
        {(cameraState === 'active' || capturedImage) && (
          <div className="mt-4 flex gap-3 z-10">
            <button
              onClick={resetScanner}
              aria-label={t['scanAnotherPhoto'] || 'Scan another photo'}
              className="px-4 py-2 rounded-full bg-[#2C2420] border border-[#C46A4A]/25 text-[#F5EDE4] text-xs hover:bg-[#C46A4A] hover:text-white cursor-pointer transition-all duration-280 shadow-md"
            >
              {t['scanAnotherPhoto'] || '🔄 SCAN ANOTHER PHOTO'}
            </button>
          </div>
        )}
      </div>

      {/* UNKNOWN / LOW CONFIDENCE SCAN RESULT CARD */}
      {scanResult && !scanResult.identified && (
        <div className={`p-6 rounded-3xl border-2 border-amber-500/40 shadow-lg animate-fade-in space-y-4 text-left ${
          isDarkMode ? 'bg-[#2C2420]/90 text-[#F5EDE4]' : 'bg-white text-[#2C2420]'
        }`}>
          <div className="flex justify-between items-center pb-3 border-b border-amber-500/20">
            <div className="flex items-center gap-2 text-amber-500 font-bold text-xs uppercase tracking-widest">
              <span>❓</span>
              <span>{t['monumentNotIdentifiedTitle'] || 'Monument Not Confidently Identified'}</span>
              {scanResult.confidencePct > 0 && (
                <span className="opacity-75">({scanResult.confidencePct}% CONFIDENCE)</span>
              )}
            </div>
            <span className="text-[10px] text-amber-500/80 font-semibold uppercase">{t['threshold75'] || 'THRESHOLD: 75%'}</span>
          </div>

          <p className="text-xs opacity-85 leading-relaxed">
            {t['monumentNotIdentifiedDesc'] || 'We could not match this photo to one of our 34+ heritage sites with high confidence. Try uploading a clearer photo showing the main facade, domes, or distinctive architectural details.'}
          </p>

          {scanResult.aiNotes && (
            <div className="text-[11px] text-[#C46A4A] font-medium pt-1">
              💡 AI Note: {scanResult.aiNotes}
            </div>
          )}

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={resetScanner}
              className="er-pill-btn cursor-pointer"
            >
              {t['scanAnotherPhoto'] || '🔄 SCAN ANOTHER PHOTO'}
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="er-pill-btn-green cursor-pointer"
            >
              {t['uploadInsteadBtn'] || '📁 UPLOAD AN IMAGE'}
            </button>
          </div>
        </div>
      )}

      {/* CONFIDENTLY IDENTIFIED SCAN RESULT CARD */}
      {scanResult && scanResult.identified && scanResult.monument && identifiedMonument && (
        <div className={`p-6 rounded-3xl border-2 border-[#7A9E7E] shadow-[0_0_40px_rgba(122,158,126,0.2)] animate-fade-in space-y-4 ${
          isDarkMode
            ? 'bg-[#2C2420]/90 text-[#F5EDE4]'
            : 'bg-white text-[#2C2420]'
        }`}>
          <div className="flex justify-between items-center pb-3 border-b border-[#7A9E7E]/25">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-[#7A9E7E] animate-ping" />
              <span className="text-xs text-[#7A9E7E] uppercase tracking-widest font-bold">
                {t['monumentIdentified'] || 'MONUMENT IDENTIFIED'} ({scanResult.confidencePct}% CONFIDENCE)
              </span>
            </div>
            <span className="text-xs text-[#C46A4A] font-bold">{t['geminiVisionVerified'] || 'GEMINI VISION VERIFIED'}</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 items-center">
            <ImageWithFallback
              src={identifiedMonument.imageUrl}
              alt={identifiedMonument.name}
              monumentName={identifiedMonument.name}
              referrerPolicy="no-referrer"
              className="w-full sm:w-48 h-36 object-cover rounded-2xl border border-[#C46A4A]/25 shadow-sm"
            />

            <div className="flex-1 space-y-2 text-left">
              <h2 className="text-2xl font-bold">
                {identifiedMonument.name}
              </h2>
              <div className="text-xs text-[#7A9E7E] font-medium">
                📍 {identifiedMonument.location}, {identifiedMonument.state} • {identifiedMonument.era}
              </div>
              <p className="text-xs opacity-80 leading-relaxed">
                {identifiedMonument.shortDescription}
              </p>
              <div className="text-[11px] text-[#C46A4A] font-semibold">
                💡 AI Note: {scanResult.aiNotes}
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <button
                  onClick={() => onMonumentIdentified(scanResult.monument!)}
                  className="er-pill-btn-green cursor-pointer"
                >
                  {t['exploreFullDetails'] || 'EXPLORE FULL MONUMENT DETAILS →'}
                </button>
                <button
                  onClick={() => onOpen3D(scanResult.monument!)}
                  className="px-4 py-2 rounded-full bg-[#1E1B18] border border-[#C46A4A] text-[#C46A4A] text-xs font-bold hover:bg-[#C46A4A] hover:text-white cursor-pointer transition-all duration-280"
                >
                  {t['view3d'] || '3D VIEW'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MonumentScanner;
