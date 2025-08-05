import React, { useRef } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

interface CategoryBarProps {
  tags: string[];
  selectedTag: string;
  onSelectTag: (tag: string) => void;
}

const CategoryBar: React.FC<CategoryBarProps> = ({ tags, selectedTag, onSelectTag }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const displayTags = ['All', ...tags];

  const handleScroll = (scrollOffset: number) => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: scrollOffset, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative -mx-4 sm:-mx-6 lg:-mx-8">
      <button 
          onClick={() => handleScroll(-200)}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-dark-1/80 backdrop-blur-sm hover:bg-dark-2 rounded-full p-1.5 hidden md:block ml-4"
        >
          <ChevronLeftIcon className="h-5 w-5" />
      </button>
      <div 
        ref={scrollContainerRef}
        className="flex items-center space-x-3 overflow-x-auto scrollbar-hide px-4 sm:px-6 lg:px-8 py-2"
      >
        {displayTags.map((category) => (
          <button
            key={category}
            onClick={() => onSelectTag(category)}
            className={`px-4 py-2 text-sm font-semibold rounded-lg whitespace-nowrap transition-colors flex-shrink-0 ${
              selectedTag === category
                ? 'bg-light-1 text-dark-1'
                : 'bg-dark-2 hover:bg-dark-3 text-light-1'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <button 
          onClick={() => handleScroll(200)}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-dark-1/80 backdrop-blur-sm hover:bg-dark-2 rounded-full p-1.5 hidden md:block mr-4"
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>
    </div>
  );
};

export default CategoryBar;