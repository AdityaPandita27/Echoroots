import React, { useState, useEffect } from 'react';
import { Landmark } from 'lucide-react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackSrc?: string;
  monumentName?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  fallbackSrc,
  monumentName,
  className = '',
  style = {},
  ...props
}) => {
  const [currentSrc, setCurrentSrc] = useState<string>(src);
  const [hasError, setHasError] = useState<boolean>(false);
  const [triedFallback, setTriedFallback] = useState<boolean>(false);

  useEffect(() => {
    setCurrentSrc(src);
    setHasError(false);
    setTriedFallback(false);
  }, [src]);

  const handleError = () => {
    if (fallbackSrc && !triedFallback) {
      setTriedFallback(true);
      setCurrentSrc(fallbackSrc);
    } else {
      setHasError(true);
    }
  };

  if (hasError || !currentSrc) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-amber-950/80 via-amber-900/40 to-stone-900 border border-amber-500/20 text-amber-100/90 select-none overflow-hidden ${className}`}
        style={{ minHeight: '140px', ...style }}
        aria-label={alt || monumentName || 'EchoRoots Monument'}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,119,6,0.15)_0,transparent_70%)] pointer-events-none" />
        <div className="z-10 flex flex-col items-center justify-center p-4 text-center">
          <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-2 shadow-inner">
            <Landmark className="w-5 h-5 text-amber-400" />
          </div>
          <span className="font-serif font-semibold text-sm tracking-wide text-amber-200 line-clamp-1">
            {monumentName || alt || 'Indian Heritage Site'}
          </span>
          <span className="text-[10px] font-sans uppercase tracking-widest text-amber-400/60 mt-1">
            EchoRoots Monument
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading="lazy"
      onError={handleError}
      className={className}
      style={style}
      {...props}
    />
  );
};

export default ImageWithFallback;
