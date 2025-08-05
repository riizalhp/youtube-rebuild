
import React, { useState, useMemo } from 'react';
import { Video, Short, Ad } from '../types';
import VideoCard from './VideoCard';
import ShortsCard from './ShortsCard';
import { ShortsIcon, FireIcon, ClockIcon } from './Icons';
import AdBanner from './AdBanner';
import Pagination from './Pagination';
import CategoryBar from './CategoryBar';
import VideoCarousel from './VideoCarousel';

interface HomeProps {
  longVideos: Video[];
  shorts: Short[];
  ads: Ad[];
  allTags: string[];
}

const VIDEOS_PER_PAGE = 8;
const SHORTS_PER_PAGE = 12;

const Home: React.FC<HomeProps> = ({ longVideos, shorts, ads, allTags }) => {
  const [curatedCurrentPage, setCuratedCurrentPage] = useState(1);
  const [filteredCurrentPage, setFilteredCurrentPage] = useState(1);
  const [filteredShortsCurrentPage, setFilteredShortsCurrentPage] = useState(1);
  const [selectedTag, setSelectedTag] = useState('All');

  // Ad Filtering Logic
  const activeAds = useMemo(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    return ads.filter(ad => {
        if (ad.placement !== 'banner') return false;
        const hasStarted = !ad.startDate || ad.startDate <= todayStr;
        const hasNotEnded = !ad.endDate || ad.endDate >= todayStr;
        return hasStarted && hasNotEnded;
    });
  }, [ads]);

  const firstAd = activeAds[0];
  const secondAd = activeAds[1];

  // --- Curated View Logic ---
  const trendingVideos = useMemo(() => {
    return [...longVideos].sort(() => 0.5 - Math.random()).slice(0, VIDEOS_PER_PAGE);
  }, [longVideos]);
  
  const latestVideos = useMemo(() => {
    return [...longVideos].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }, [longVideos]);

  const firstLatestBatch = latestVideos.slice(0, VIDEOS_PER_PAGE);
  const remainingVideos = latestVideos.slice(VIDEOS_PER_PAGE);
  const curatedTotalPages = Math.ceil(remainingVideos.length / VIDEOS_PER_PAGE);
  const paginatedCuratedVideos = remainingVideos.slice(
    (curatedCurrentPage - 1) * VIDEOS_PER_PAGE,
    curatedCurrentPage * VIDEOS_PER_PAGE
  );

  const handleCuratedPageChange = (page: number) => {
    if (page >= 1 && page <= curatedTotalPages) {
      setCuratedCurrentPage(page);
    }
  };

  // --- Filtered View Logic ---
  const filteredShorts = useMemo(() => {
    if (selectedTag === 'All') return [];
    return shorts.filter(s => s.tags?.includes(selectedTag));
  }, [selectedTag, shorts]);

  const filteredVideos = useMemo(() => {
    if (selectedTag === 'All') return [];
    return longVideos.filter(v => v.tags?.includes(selectedTag));
  }, [selectedTag, longVideos]);

  const filteredShortsTotalPages = Math.ceil(filteredShorts.length / SHORTS_PER_PAGE);
  const paginatedFilteredShorts = filteredShorts.slice(
    (filteredShortsCurrentPage - 1) * SHORTS_PER_PAGE,
    filteredShortsCurrentPage * SHORTS_PER_PAGE
  );
  
  const handleFilteredShortsPageChange = (page: number) => {
    if (page >= 1 && page <= filteredShortsTotalPages) {
      setFilteredShortsCurrentPage(page);
    }
  };

  const filteredTotalPages = Math.ceil(filteredVideos.length / VIDEOS_PER_PAGE);
  const paginatedFilteredVideos = filteredVideos.slice(
    (filteredCurrentPage - 1) * VIDEOS_PER_PAGE,
    filteredCurrentPage * VIDEOS_PER_PAGE
  );

  const handleFilteredPageChange = (page: number) => {
    if (page >= 1 && page <= filteredTotalPages) {
      setFilteredCurrentPage(page);
    }
  };

  // --- Tag Selection Handler ---
  const handleSelectTag = (tag: string) => {
    setSelectedTag(tag);
    setFilteredCurrentPage(1); // Reset page when filter changes
    setFilteredShortsCurrentPage(1);
  };
  
  return (
    <div className="space-y-8">
      <CategoryBar tags={allTags} selectedTag={selectedTag} onSelectTag={handleSelectTag} />
      
      {selectedTag === 'All' ? (
        // Curated View
        <>
          {firstAd && <AdBanner ad={firstAd} />}

          <VideoCarousel
            title="Shorts"
            icon={<ShortsIcon className="h-7 w-7 text-brand-red" />}
          >
            {shorts.map((short) => (
              <div key={short.id} className="flex-shrink-0 w-44 md:w-48">
                <ShortsCard short={short} />
              </div>
            ))}
          </VideoCarousel>

          <hr className="border-dark-3" />
          
          <section>
            <div className="flex items-center space-x-2 mb-4">
              <FireIcon className="h-7 w-7 text-brand-red" />
              <h2 className="text-xl font-bold">Trending</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
              {trendingVideos.map(video => (<VideoCard key={video.id} video={video} />))}
            </div>
          </section>
          
          <hr className="border-dark-3" />

          <section>
            <div className="flex items-center space-x-2 mb-4">
              <ClockIcon className="h-7 w-7 text-brand-red" />
              <h2 className="text-xl font-bold">Terbaru</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
              {firstLatestBatch.map(video => (<VideoCard key={video.id} video={video} />))}
            </div>
          </section>
          
          {secondAd && <AdBanner ad={secondAd} />}

          {paginatedCuratedVideos.length > 0 && (
            <section className="mt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
                {paginatedCuratedVideos.map(video => (<VideoCard key={video.id} video={video} />))}
              </div>
            </section>
          )}

          {curatedTotalPages > 1 && (
            <div className="mt-8">
              <Pagination currentPage={curatedCurrentPage} totalPages={curatedTotalPages} onPageChange={handleCuratedPageChange} />
            </div>
          )}
        </>
      ) : (
        // Filtered View
        <div className="space-y-8">
            {filteredShorts.length > 0 && (
              <section>
                <h2 className="text-xl font-bold mb-4">Shorts in "{selectedTag}"</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-8">
                  {paginatedFilteredShorts.map(short => (<ShortsCard key={short.id} short={short} />))}
                </div>
                {filteredShortsTotalPages > 1 && (
                  <div className="mt-8">
                    <Pagination currentPage={filteredShortsCurrentPage} totalPages={filteredShortsTotalPages} onPageChange={handleFilteredShortsPageChange} />
                  </div>
                )}
              </section>
            )}

            {filteredVideos.length > 0 && (
                <section>
                    <h2 className="text-xl font-bold mb-4">Videos in "{selectedTag}"</h2>
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
                        {paginatedFilteredVideos.map(video => (<VideoCard key={video.id} video={video} />))}
                    </div>
                    {filteredTotalPages > 1 && (
                        <div className="mt-8">
                            <Pagination currentPage={filteredCurrentPage} totalPages={filteredTotalPages} onPageChange={handleFilteredPageChange} />
                        </div>
                    )}
                </section>
            )}

            {filteredShorts.length === 0 && filteredVideos.length === 0 && (
                <div className="text-center py-16">
                    <h2 className="text-2xl font-bold">No results found for "{selectedTag}"</h2>
                    <p className="text-gray-400 mt-2">Try selecting a different category.</p>
                </div>
            )}
        </div>
      )}
    </div>
  );
};

export default Home;
