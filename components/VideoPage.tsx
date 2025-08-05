
import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import RecommendedVideoCard from './RecommendedVideoCard';
import { Video, Ad, Short } from '../types';
import { getYouTubeEmbedUrl, getDoodstreamEmbedUrl } from '../utils/videoUtils';
import AdBanner from './AdBanner';
import { ShortsIcon } from './Icons';
import ShortsCard from './ShortsCard';
import VideoCarousel from './VideoCarousel';

interface VideoPageProps {
  videos: Video[];
  ads: Ad[];
  shorts: Short[];
}

const VideoPage: React.FC<VideoPageProps> = ({ videos, ads, shorts }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [video, setVideo] = useState<Video | undefined>(undefined);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  
  useEffect(() => {
    const currentVideo = videos.find(v => v.id === id);
    if (currentVideo) {
      setVideo(currentVideo);
      setIsDescriptionExpanded(false);
      window.scrollTo(0, 0);
    } else {
      navigate('/');
    }
  }, [id, videos, navigate]);

  const recommendedVideos = useMemo(() => {
    // Filter out the current video and then shuffle the rest
    return videos
      .filter(v => v.id !== id)
      .sort(() => 0.5 - Math.random());
  }, [id, videos]);
  
  const randomShorts = useMemo(() => {
    return [...shorts].sort(() => 0.5 - Math.random()).slice(0, 10);
  }, [shorts]);

  const activeAds = useMemo(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    return ads.filter(ad => {
        if (ad.placement !== 'banner') return false;
        const hasStarted = !ad.startDate || ad.startDate <= todayStr;
        const hasNotEnded = !ad.endDate || ad.endDate >= todayStr;
        return hasStarted && hasNotEnded;
    });
  }, [ads]);

  // Use the third available ad for this page, as first two are on Home
  const adForVideoPage = activeAds[2];


  if (!video) {
    return <div className="text-center py-20">Loading video...</div>;
  }

  const youtubeEmbedUrl = getYouTubeEmbedUrl(video.videoUrl);
  const doodstreamEmbedUrl = getDoodstreamEmbedUrl(video.videoUrl);

  const toggleDescription = () => {
    setIsDescriptionExpanded(!isDescriptionExpanded);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Video Player */}
          <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-lg">
            {youtubeEmbedUrl ? (
              <iframe
                key={video.id}
                src={youtubeEmbedUrl}
                title={video.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            ) : doodstreamEmbedUrl ? (
              <iframe
                key={video.id}
                src={doodstreamEmbedUrl}
                title={video.title}
                frameBorder="0"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            ) : (
              <video
                key={video.id}
                src={video.videoUrl}
                controls
                autoPlay
                className="w-full h-full"
              >
                Your browser does not support the video tag.
              </video>
            )}
          </div>

          {/* Video Metadata */}
          <div className="mt-4">
            <h1 className="text-xl font-bold mb-3">{video.title}</h1>
          </div>
          
          {/* Description Box */}
          <div className="bg-dark-2 p-4 rounded-xl mt-4 cursor-pointer hover:bg-dark-3 transition-colors" onClick={toggleDescription}>
              <div className="flex space-x-4 font-semibold text-sm">
                  <p>{video.views} views</p>
                  <p>{video.uploadedAt}</p>
              </div>
              <p className={`mt-2 text-sm whitespace-pre-wrap ${!isDescriptionExpanded ? 'line-clamp-2' : ''}`}>
                  {video.description}
              </p>
              <button className="font-semibold text-sm mt-2">
                  {isDescriptionExpanded ? 'Show less' : '...more'}
              </button>
          </div>

          {/* Ad Banner */}
          {adForVideoPage && (
            <div className="mt-6">
              <AdBanner ad={adForVideoPage} />
            </div>
          )}

          {/* Shorts Section */}
          {randomShorts.length > 0 && (
            <div className="mt-8">
               <VideoCarousel
                title="Shorts"
                icon={<ShortsIcon className="h-7 w-7 text-brand-red" />}
              >
                {randomShorts.map((short) => (
                  <div key={short.id} className="flex-shrink-0 w-44 md:w-48">
                    <ShortsCard short={short} />
                  </div>
                ))}
              </VideoCarousel>
            </div>
          )}

        </div>

        {/* Recommended Videos */}
        <div className="lg:col-span-1 mt-8 lg:mt-0">
          <h2 className="text-lg font-bold mb-4">Up Next</h2>
          <div className="space-y-4">
              {recommendedVideos.map(recVideo => (
                  <RecommendedVideoCard key={recVideo.id} video={recVideo} />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPage;
