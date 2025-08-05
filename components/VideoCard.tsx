
import React from 'react';
import { Link } from 'react-router-dom';
import { Video } from '../types';

interface VideoCardProps {
  video: Video;
}

const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  return (
    <Link to={`/video/${video.id}`} className="flex flex-col space-y-3 group">
      <div className="relative rounded-xl overflow-hidden">
        <img 
          src={video.thumbnailUrl} 
          alt={video.title}
          className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex items-start space-x-3">
        <div className="flex flex-col">
          <h3 className="text-md font-semibold text-light-1 leading-snug">{video.title}</h3>
          <div className="text-sm text-gray-400 mt-1">
            <span>{video.views} views</span>
            <span className="mx-1">&bull;</span>
            <span>{video.uploadedAt}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default VideoCard;