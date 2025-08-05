
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MenuIcon, LogoIcon, SearchIcon, SparklesIcon } from './Icons';
import GeminiIdeaModal from './GeminiIdeaModal';

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  const [isModalOpen, setModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedQuery = searchQuery.trim();
    if (trimmedQuery) {
      navigate(`/search?q=${encodeURIComponent(trimmedQuery)}`);
    } else {
      navigate('/');
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-dark-1/80 backdrop-blur-md h-16 flex items-center justify-between px-4">
        <div className="flex items-center space-x-4">
          <button onClick={toggleSidebar} className="p-2 rounded-full hover:bg-dark-2 transition-colors">
            <MenuIcon />
          </button>
          <LogoIcon />
        </div>
        
        <div className="flex-1 flex justify-center px-4 lg:px-16">
          <form onSubmit={handleSearch} className="w-full max-w-2xl flex items-center">
            <input 
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-dark-3 border border-dark-3 rounded-l-full px-4 py-2 focus:outline-none focus:border-brand-red transition-colors"
            />
            <button type="submit" aria-label="Search" className="bg-dark-2 hover:bg-dark-3 border border-dark-3 border-l-0 rounded-r-full px-5 py-2 transition-colors">
              <SearchIcon />
            </button>
          </form>
        </div>

        <div className="flex items-center space-x-3">
            <button 
              onClick={() => setModalOpen(true)}
              className="hidden sm:flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-3 py-2 rounded-full transition-colors"
            >
              <SparklesIcon className="h-5 w-5"/>
              <span className="hidden md:block">Generate Idea</span>
            </button>
        </div>
      </header>
      <div className="h-16" /> 
      <GeminiIdeaModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};

export default Header;