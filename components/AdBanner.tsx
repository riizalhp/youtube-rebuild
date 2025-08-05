import React from 'react';
import { Ad } from '../types';

interface AdBannerProps {
  ad: Ad;
}

const AdBanner: React.FC<AdBannerProps> = ({ ad }) => {
  return (
    <a
      href={ad.linkUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="relative block rounded-xl overflow-hidden my-6 h-56 md:h-64 flex items-end p-6 md:p-8 text-white group"
    >
      {/* Background Image */}
      <img
        src={ad.imageUrl}
        alt={ad.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>
      
      {/* Ad Label */}
      <span className="absolute top-3 left-3 bg-black/60 text-white text-xs font-bold px-2 py-1 rounded">
        Ad
      </span>

      {/* Content */}
      <div className="relative z-10 w-full">
        <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight drop-shadow-lg">{ad.title}</h3>
        <p className="mt-1 md:mt-2 max-w-lg text-sm md:text-base text-gray-200 drop-shadow-md">
          {ad.description}
        </p>
      </div>
    </a>
  );
};

export default AdBanner;