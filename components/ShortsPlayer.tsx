import React, { useRef, useEffect, useState } from 'react';
import { Short } from '../types';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import { getYouTubeEmbedUrl, getDoodstreamEmbedUrl } from '../utils/videoUtils';

interface ShortsPlayerProps {
  short: Short;
}

const ShortsPlayer: React.FC<ShortsPlayerProps> = ({ short }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Use a higher threshold for shorts to ensure they are mostly in view before playing
  const entry = useIntersectionObserver(containerRef, { threshold: 0.7 });
  const isVisible = !!entry?.isIntersecting;

  const youtubeEmbedUrl = getYouTubeEmbedUrl(short.videoUrl);
  const doodstreamEmbedUrl = getDoodstreamEmbedUrl(short.videoUrl);
  const embedUrl = youtubeEmbedUrl || doodstreamEmbedUrl;

  useEffect(() => {
    // This logic only applies to direct video files, not iframes
    if (!embedUrl) {
      if (isVisible) {
        videoRef.current?.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {
          // Autoplay was prevented.
          setIsPlaying(false);
        });
      } else {
        videoRef.current?.pause();
        setIsPlaying(false);
      }
    }
    // For iframes, visibility is handled by conditionally setting the `src` attribute below.
    // This automatically handles play/pause on scroll, which is a more reliable method for embedded content.
  }, [isVisible, embedUrl]);

  const togglePlay = () => {
    // We can't programmatically toggle play/pause for cross-origin iframes, so this only works for direct videos.
    if (embedUrl) {
      return;
    }
    if (videoRef.current) {
        if (isPlaying) {
            videoRef.current.pause();
            setIsPlaying(false);
        } else {
            videoRef.current.play();
            setIsPlaying(true);
        }
    }
  };

  return (
    <div ref={containerRef} className="h-full snap-center flex items-center justify-center relative bg-black">
      {embedUrl ? (
        <iframe
          // Set the src only when the component is visible to enable autoplay-on-scroll
          src={isVisible ? embedUrl : ''}
          title={short.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="w-full h-full object-contain"
        ></iframe>
      ) : (
        <video
          ref={videoRef}
          src={short.videoUrl}
          loop
          muted
          playsInline
          className="h-full w-auto object-contain"
          onClick={togglePlay}
        >
          Your browser does not support the video tag.
        </video>
      )}

      <div className="absolute bottom-5 left-3 text-white p-2 pointer-events-none">
        <p className="text-sm">{short.title}</p>
      </div>

    </div>
  );
};

export default ShortsPlayer;
