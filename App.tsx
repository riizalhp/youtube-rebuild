import React, { useState } from 'react';
import { Routes, Route, Outlet, useLocation, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Home from './components/Home';
import ShortsContainer from './components/ShortsContainer';
import VideoPage from './components/VideoPage';
import AdminPage from './components/AdminPage';
import SearchResultsPage from './components/SearchResultsPage';
import LoginPage from './components/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';
import { longVideos as initialLongVideos, shorts as initialShorts, initialTags, initialAds } from './data/mockData';
import { Video, Short, Ad } from './types';

const AppLayout = () => {
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const location = useLocation();

    const toggleSidebar = () => {
      setSidebarOpen(!isSidebarOpen);
    };

    const isVideoOrSearchPage = location.pathname.startsWith('/video/') || location.pathname.startsWith('/search');

    return (
        <div className="bg-dark-1 text-light-1 min-h-screen">
          <Header toggleSidebar={toggleSidebar} />
          <div className="flex">
            <Sidebar isOpen={isSidebarOpen} />
            <main className={`flex-grow transition-all duration-300 ease-in-out ${isSidebarOpen ? 'ml-60' : 'ml-20'}`}>
              <div className={!isVideoOrSearchPage ? "p-4 sm:p-6 lg:p-8" : ""}>
                <Outlet />
              </div>
            </main>
          </div>
        </div>
    );
};

function App() {
  const [longVideos, setLongVideos] = useState<Video[]>(initialLongVideos);
  const [shorts, setShorts] = useState<Short[]>(initialShorts);
  const [allTags, setAllTags] = useState<string[]>(initialTags);
  const [ads, setAds] = useState<Ad[]>(initialAds);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const navigate = useNavigate();

  const handleLogin = () => {
    setIsAdminAuthenticated(true);
    navigate('/admin');
  };

  const handleLogout = () => {
    setIsAdminAuthenticated(false);
    navigate('/');
  };

  return (
    <Routes>
      <Route path="/login" element={<LoginPage onLogin={handleLogin} isAuthenticated={isAdminAuthenticated} />} />

      <Route element={<AppLayout />}>
        <Route path="/" element={<Home longVideos={longVideos} shorts={shorts} ads={ads} allTags={allTags} />} />
        <Route path="/shorts" element={<ShortsContainer shorts={shorts} ads={ads} />} />
        <Route path="/video/:id" element={<VideoPage videos={longVideos} ads={ads} shorts={shorts} />} />
        <Route path="/search" element={<SearchResultsPage longVideos={longVideos} shorts={shorts} />} />
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute isAuthenticated={isAdminAuthenticated}>
              <AdminPage 
                longVideos={longVideos}
                shorts={shorts}
                setLongVideos={setLongVideos}
                setShorts={setShorts}
                allTags={allTags}
                setAllTags={setAllTags}
                ads={ads}
                setAds={setAds}
                handleLogout={handleLogout}
              />
            </ProtectedRoute>
          } 
        />
        <Route path="*" element={<Home longVideos={longVideos} shorts={shorts} ads={ads} allTags={allTags} />} />
      </Route>
    </Routes>
  );
}

export default App;