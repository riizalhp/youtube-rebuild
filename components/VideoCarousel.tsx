
import React, { useRef } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

interface VideoCarouselProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

const VideoCarousel: React.FC<VideoCarouselProps> = ({ title, icon, children }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.clientWidth * 0.8;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          {icon}
          <h2 className="text-xl font-bold">{title}</h2>
        </div>
        <div className="hidden md:flex items-center space-x-2">
          <button
            onClick={() => handleScroll('left')}
            className="bg-dark-2 hover:bg-dark-3 rounded-full p-2 transition-colors"
            aria-label="Scroll left"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <button
            onClick={() => handleScroll('right')}
            className="bg-dark-2 hover:bg-dark-3 rounded-full p-2 transition-colors"
            aria-label="Scroll right"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div
        ref={scrollContainerRef}
        className="flex space-x-4 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide"
      >
        {children}
      </div>
    </section>
  );
};

export default VideoCarousel;
