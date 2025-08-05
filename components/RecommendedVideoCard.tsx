
import React from 'react';
import { Link } from 'react-router-dom';
import { Video } from '../types';

interface RecommendedVideoCardProps {
  video: Video;
}

const RecommendedVideoCard: React.FC<RecommendedVideoCardProps> = ({ video }) => {
  return (
    <Link to={`/video/${video.id}`} className="flex space-x-3 group">
      <div className="flex-shrink-0 w-40">
        <div className="relative rounded-lg overflow-hidden aspect-video bg-dark-2">
            <img 
            src={video.thumbnailUrl} 
            alt={video.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
        </div>
      </div>
      <div className="flex flex-col flex-grow min-w-0">
        <h3 className="text-sm font-semibold text-light-1 leading-snug line-clamp-2">{video.title}</h3>
        <div className="text-xs text-gray-400 mt-1">
            <span>{video.views} views</span>
            <span className="mx-1">&bull;</span>
            <span>{video.uploadedAt}</span>
        </div>
      </div>
    </Link>
  );
};

export default RecommendedVideoCard;