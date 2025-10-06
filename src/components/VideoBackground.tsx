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

    const handleCanPlay = () => {
      setIsLoaded(true);
      video.play().catch(() => {
        video.muted = true;
        video.play().catch(console.error);
      });
    };

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('ended', () => {
      video.currentTime = 0;
      video.play();
    });

    return () => {
      video.removeEventListener('canplay', handleCanPlay);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      <video
        ref={videoRef}
        className={`w-full h-full object-cover transition-opacity duration-1000 ${
          isLoaded ? 'opacity-' + Math.round(opacity * 100) : 'opacity-0'
        }`}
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
    </div>
  );
};