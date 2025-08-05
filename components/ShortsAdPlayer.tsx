import React from 'react';
import { Ad } from '../types';

interface ShortsAdPlayerProps {
  ad: Ad;
}

const ShortsAdPlayer: React.FC<ShortsAdPlayerProps> = ({ ad }) => {
  return (
    <a
      href={ad.linkUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="h-full snap-center flex flex-col justify-end relative bg-black text-white p-5 group"
    >
      {/* Background Image */}
      <img
        src={ad.imageUrl}
        alt={ad.title}
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
      
       {/* Ad Label */}
      <span className="absolute top-4 left-4 bg-black/60 text-white text-xs font-bold px-2 py-1 rounded">
        Ad
      </span>

      {/* Content */}
      <div className="relative z-10">
        <h3 className="text-lg font-bold drop-shadow-lg">{ad.title}</h3>
        <p className="text-sm mt-1 text-gray-200 drop-shadow-md line-clamp-2">
          {ad.description}
        </p>
      </div>
    </a>
  );
};

export default ShortsAdPlayer;