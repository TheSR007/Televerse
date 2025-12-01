import { useRef, useEffect, useState } from 'react';

interface VideoBackgroundProps {
  src: string;
  webmSrc?: string;
  opacity?: number;
  fallbackImage?: string;
  poster?: string;
}

export const VideoBackground = ({ 
  src, 
  webmSrc, 
  opacity = 0.2,
  fallbackImage,
  poster,
}: VideoBackgroundProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      setIsLoaded(true);
    };

    const handleCanPlay = () => {
      video.play().catch((error) => {
        console.log('Auto-play failed, trying muted:', error);
        video.muted = true;
        video.play().catch(console.error);
      });
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('ended', () => {
      video.currentTime = 0;
      video.play();
    });

    video.load();

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('canplay', handleCanPlay);
    };
  }, []);

  return (
    <div 
      className="fixed inset-0 z-0 overflow-hidden bg-black"
      style={{
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100vw',
        height: '100vh',
        transform: 'translateZ(0)',
        backfaceVisibility: 'hidden',
        perspective: 1000,
        willChange: 'transform',
        overflow: 'hidden',
        position: 'fixed !important' as any,
      }}
    >
      <video
        ref={videoRef}
        className={`fixed top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 transition-opacity duration-1000 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          opacity: isLoaded ? opacity : 0,
          objectFit: 'contain',
          transform: 'translate(-50%, -50%) translateZ(0)',
          backfaceVisibility: 'hidden',
          willChange: 'transform, opacity',
          display: 'block',
          minWidth: '100%',
          minHeight: '100%',
        }}
        muted
        loop
        playsInline
        preload="auto"
        poster={poster}
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
      >
        {webmSrc && <source src={webmSrc} type="video/webm" />}
        <source src={src} type="video/mp4" />
        {fallbackImage && (
          <img src={fallbackImage} alt="Background fallback" />
        )}
      </video>
      
      {!isLoaded && fallbackImage && (
        <img 
          src={fallbackImage} 
          alt="Background fallback" 
          className="fixed top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover"
          style={{ opacity }}
        />
      )}
    </div>
  );
};