
import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Video, Short } from '../types';
import VideoCard from './VideoCard';
import ShortsCard from './ShortsCard';
import Pagination from './Pagination';

interface SearchResultsPageProps {
  longVideos: Video[];
  shorts: Short[];
}

const VIDEOS_PER_PAGE = 8;
const SHORTS_PER_PAGE = 12;

const SearchResultsPage: React.FC<SearchResultsPageProps> = ({ longVideos, shorts }) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get('q');

  const [videosCurrentPage, setVideosCurrentPage] = useState(1);
  const [shortsCurrentPage, setShortsCurrentPage] = useState(1);
  
  useEffect(() => {
    // If there's no query, redirect to the homepage.
    if (!query) {
      navigate('/');
      return;
    }
    // Reset pages when query changes
    setVideosCurrentPage(1);
    setShortsCurrentPage(1);
  }, [query, navigate]);


  const filteredVideos = useMemo(() => {
    if (!query) return []; // Should not happen due to redirect, but good practice
    const lowerCaseQuery = query.toLowerCase();
    return longVideos.filter(
      v => v.title.toLowerCase().includes(lowerCaseQuery) || v.description.toLowerCase().includes(lowerCaseQuery)
    );
  }, [query, longVideos]);

  const filteredShorts = useMemo(() => {
    if (!query) return []; // Should not happen due to redirect, but good practice
    const lowerCaseQuery = query.toLowerCase();
    return shorts.filter(
      s => s.title.toLowerCase().includes(lowerCaseQuery) || s.description.toLowerCase().includes(lowerCaseQuery)
    );
  }, [query, shorts]);

  // Pagination for videos
  const videosTotalPages = Math.ceil(filteredVideos.length / VIDEOS_PER_PAGE);
  const paginatedVideos = filteredVideos.slice(
    (videosCurrentPage - 1) * VIDEOS_PER_PAGE,
    videosCurrentPage * VIDEOS_PER_PAGE
  );
  const handleVideosPageChange = (page: number) => {
    if (page >= 1 && page <= videosTotalPages) {
      setVideosCurrentPage(page);
    }
  };

  // Pagination for shorts
  const shortsTotalPages = Math.ceil(filteredShorts.length / SHORTS_PER_PAGE);
  const paginatedShorts = filteredShorts.slice(
    (shortsCurrentPage - 1) * SHORTS_PER_PAGE,
    shortsCurrentPage * SHORTS_PER_PAGE
  );
  const handleShortsPageChange = (page: number) => {
    if (page >= 1 && page <= shortsTotalPages) {
      setShortsCurrentPage(page);
    }
  };

  // Avoid flicker during redirect
  if (!query) {
    return null;
  }

  const noResults = filteredVideos.length === 0 && filteredShorts.length === 0;

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      <h1 className="text-2xl font-bold">
        {`Search results for: "${query}"`}
      </h1>

      {noResults ? (
        <div className="text-center py-16">
          <h2 className="text-2xl font-bold">No results found</h2>
          <p className="text-gray-400 mt-2">Try searching for something else.</p>
        </div>
      ) : (
        <>
          {filteredShorts.length > 0 && (
            <section>
              <h2 className="text-xl font-bold mb-4">Shorts</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-8">
                {paginatedShorts.map(short => <ShortsCard key={short.id} short={short} />)}
              </div>
              {shortsTotalPages > 1 && (
                <div className="mt-8">
                  <Pagination currentPage={shortsCurrentPage} totalPages={shortsTotalPages} onPageChange={handleShortsPageChange} />
                </div>
              )}
            </section>
          )}

          {filteredVideos.length > 0 && (
            <section>
              <h2 className="text-xl font-bold mb-4">Videos</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
                {paginatedVideos.map(video => <VideoCard key={video.id} video={video} />)}
              </div>
              {videosTotalPages > 1 && (
                <div className="mt-8">
                  <Pagination currentPage={videosCurrentPage} totalPages={videosTotalPages} onPageChange={handleVideosPageChange} />
                </div>
              )}
            </section>
          )}
        </>
      )}
    </div>
  );
};

export default SearchResultsPage;