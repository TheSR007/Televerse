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
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [videoAspect, setVideoAspect] = useState<number>(16/9); // Default aspect ratio

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      // Get the actual video dimensions
      if (video.videoWidth > 0 && video.videoHeight > 0) {
        const aspect = video.videoWidth / video.videoHeight;
        setVideoAspect(aspect);
        // console.log('Video dimensions:', video.videoWidth, 'x', video.videoHeight, 'Aspect:', aspect);
      }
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

    // Force load the video
    video.load();

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('canplay', handleCanPlay);
    };
  }, []);

  // Adjust video sizing based on aspect ratio
  useEffect(() => {
    const updateVideoSize = () => {
      const video = videoRef.current;
      const container = containerRef.current;
      if (!video || !container) return;

      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;
      const containerAspect = containerWidth / containerHeight;

      if (containerAspect > videoAspect) {
        // Container is wider than video - fit to height, width will be auto
        video.style.width = 'auto';
        video.style.height = '100%';
        video.style.left = '50%';
        video.style.transform = 'translateX(-50%)';
      } else {
        // Container is taller than video - fit to width, height will be auto
        video.style.width = '100%';
        video.style.height = 'auto';
        video.style.left = '0';
        video.style.transform = 'none';
      }
    };

    updateVideoSize();
    window.addEventListener('resize', updateVideoSize);

    return () => {
      window.removeEventListener('resize', updateVideoSize);
    };
  }, [videoAspect]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-0 overflow-hidden bg-black"
    >
      <video
        ref={videoRef}
        className={`absolute top-0 transition-opacity duration-1000 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          opacity: isLoaded ? opacity : 0,
          minWidth: '100%',
          minHeight: '100%',
          objectFit: 'cover', // Fallback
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
          <img src={fallbackImage} alt="Background fallback" className="w-full h-full object-cover" />
        )}
      </video>
      
      {/* Fallback if video doesn't load */}
      {!isLoaded && fallbackImage && (
        <img 
          src={fallbackImage} 
          alt="Background fallback" 
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity }}
        />
      )}
    </div>
  );
};