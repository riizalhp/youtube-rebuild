import React from 'react';
import { Link } from 'react-router-dom';
import { Short } from '../types';

interface ShortsCardProps {
  short: Short;
}

const ShortsCard: React.FC<ShortsCardProps> = ({ short }) => {
  return (
    <Link to="/shorts" className="group">
      <div className="relative overflow-hidden rounded-xl aspect-[9/16] bg-dark-2">
        <img
          src={short.thumbnailUrl}
          alt={short.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="mt-2 pr-2">
        <h3 className="text-sm font-semibold text-light-1 leading-snug line-clamp-2 h-10">{short.title}</h3>
        <p className="text-xs text-gray-400 mt-0.5">{short.views} views</p>
      </div>
    </Link>
  );
};

export default ShortsCard;