
import React, { useState, useMemo } from 'react';
import { Video, Short, Ad } from '../types';
import { LogoutIcon, EditIcon, TrashIcon, SearchIcon } from './Icons';
import EditVideoModal from './EditVideoModal';
import EditAdModal from './EditAdModal';
import AdminTabs from './AdminTabs';
import DataTable, { Column } from './DataTable';

interface AdminPageProps {
  longVideos: Video[];
  shorts: Short[];
  setLongVideos: React.Dispatch<React.SetStateAction<Video[]>>;
  setShorts: React.Dispatch<React.SetStateAction<Short[]>>;
  allTags: string[];
  setAllTags: React.Dispatch<React.SetStateAction<string[]>>;
  ads: Ad[];
  setAds: React.Dispatch<React.SetStateAction<Ad[]>>;
  handleLogout: () => void;
}

type Tab = 'videos' | 'shorts' | 'ads' | 'tags';

const AdminPage: React.FC<AdminPageProps> = ({ longVideos, shorts, setLongVideos, setShorts, allTags, setAllTags, ads, setAds, handleLogout }) => {
  const [activeTab, setActiveTab] = useState<Tab>('videos');
  const [showAddFormFor, setShowAddFormFor] = useState<Tab | null>(null);

  // Filter states
  const [videoFilter, setVideoFilter] = useState({ text: '', tag: 'all' });
  const [shortFilter, setShortFilter] = useState({ text: '', tag: 'all' });
  const [adFilter, setAdFilter] = useState({ text: '', placement: 'all' });

  // Video form states
  const [title, setTitle] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [description, setDescription] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [videoType, setVideoType] = useState<'long' | 'short'>('long');

  // Tag management state
  const [newTagName, setNewTagName] = useState('');
  
  // Ad management states
  const [adImageUrl, setAdImageUrl] = useState('');
  const [adTitle, setAdTitle] = useState('');
  const [adDescription, setAdDescription] = useState('');
  const [adLinkUrl, setAdLinkUrl] = useState('');
  const [adPlacement, setAdPlacement] = useState<'banner' | 'short'>('banner');
  const [adStartDate, setAdStartDate] = useState('');
  const [adEndDate, setAdEndDate] = useState('');

  // Edit Modal States
  const [editingVideo, setEditingVideo] = useState<Video | Short | null>(null);
  const [editingAd, setEditingAd] = useState<Ad | null>(null);

  const handleOpenEditVideoModal = (video: Video | Short) => setEditingVideo(video);
  const handleOpenEditAdModal = (ad: Ad) => setEditingAd(ad);
  const handleCloseModals = () => {
    setEditingVideo(null);
    setEditingAd(null);
  };

  const handleUpdateVideo = (updatedVideo: Video | Short) => {
    if ('comments' in updatedVideo) {
      setShorts(prev => prev.map(s => s.id === updatedVideo.id ? updatedVideo as Short : s));
    } else {
      setLongVideos(prev => prev.map(v => v.id === updatedVideo.id ? updatedVideo as Video : v));
    }
    handleCloseModals();
  };
  
  const handleUpdateAd = (updatedAd: Ad) => {
    setAds(prev => prev.map(ad => ad.id === updatedAd.id ? updatedAd : ad));
    handleCloseModals();
  };

  const resetVideoForm = () => {
    setTitle('');
    setVideoUrl('');
    setThumbnailUrl('');
    setDescription('');
    setSelectedTags([]);
    setVideoType('long');
  };

  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !videoUrl || !thumbnailUrl) {
      alert('Please fill in Title, Video URL, and Thumbnail URL.');
      return;
    }
    const newVideo = {
      id: crypto.randomUUID(),
      title, videoUrl, thumbnailUrl, description,
      views: '0', uploadedAt: 'Just now', likes: 0, dislikes: 0,
      tags: selectedTags, createdAt: new Date(),
    };
    if (videoType === 'long') {
      setLongVideos(prev => [newVideo, ...prev]);
    } else {
      setShorts(prev => [{ ...newVideo, comments: '0' }, ...prev]);
    }
    resetVideoForm();
  };
  
  const handleDeleteLongVideo = (id: string) => setLongVideos(prev => prev.filter(v => v.id !== id));
  const handleDeleteShort = (id: string) => setShorts(prev => prev.filter(s => s.id !== id));

  const handleAddTag = () => {
    const trimmedTag = newTagName.trim();
    if (trimmedTag && !allTags.includes(trimmedTag)) {
      setAllTags(prev => [...prev, trimmedTag].sort());
      setNewTagName('');
    } else {
      alert(trimmedTag ? "This tag already exists." : "Tag name cannot be empty.");
    }
  };

  const handleDeleteTag = (tagToDelete: string) => {
    if (window.confirm(`Are you sure you want to delete "${tagToDelete}"? This removes it from all associated content.`)) {
      setSelectedTags(prev => prev.filter(tag => tag !== tagToDelete));
      setLongVideos(prev => prev.map(v => ({ ...v, tags: v.tags?.filter(t => t !== tagToDelete) })));
      setShorts(prev => prev.map(s => ({ ...s, tags: s.tags?.filter(t => t !== tagToDelete) })));
      setAllTags(prev => prev.filter(tag => tag !== tagToDelete));
    }
  };

  const handleTagSelection = (tag: string) => {
    setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  const resetAdForm = () => {
    setAdImageUrl(''); setAdTitle(''); setAdDescription(''); setAdLinkUrl(''); 
    setAdPlacement('banner');
    setAdStartDate(''); setAdEndDate('');
  };

  const handleAddAd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adImageUrl || !adTitle || !adLinkUrl) {
      alert('Please fill in at least Image URL, Title, and Link URL.');
      return;
    }
    const newAd: Ad = {
      id: crypto.randomUUID(), imageUrl: adImageUrl, title: adTitle, description: adDescription, linkUrl: adLinkUrl,
      placement: adPlacement,
      startDate: adStartDate || undefined, endDate: adEndDate || undefined,
    };
    setAds(prev => [...prev, newAd]);
    resetAdForm();
  };

  const handleDeleteAd = (id: string) => {
    if (window.confirm('Are you sure you want to delete this ad?')) {
      setAds(prev => prev.filter(ad => ad.id !== id));
    }
  };

  const handleTabChange = (tab: Tab) => {
    setShowAddFormFor(null);
    setActiveTab(tab);
  };
  
  const toggleAddForm = (tab: Tab) => {
    setShowAddFormFor(prev => (prev === tab ? null : tab));
  };
  
  const filteredLongVideos = useMemo(() => {
    return longVideos.filter(video => {
      const textMatch = video.title.toLowerCase().includes(videoFilter.text.toLowerCase());
      const tagMatch = videoFilter.tag === 'all' || (video.tags || []).includes(videoFilter.tag);
      return textMatch && tagMatch;
    });
  }, [longVideos, videoFilter]);

  const filteredShorts = useMemo(() => {
    return shorts.filter(short => {
      const textMatch = short.title.toLowerCase().includes(shortFilter.text.toLowerCase());
      const tagMatch = shortFilter.tag === 'all' || (short.tags || []).includes(shortFilter.tag);
      return textMatch && tagMatch;
    });
  }, [shorts, shortFilter]);

  const filteredAds = useMemo(() => {
    return ads.filter(ad => {
      const textMatch = ad.title.toLowerCase().includes(adFilter.text.toLowerCase());
      const placementMatch = adFilter.placement === 'all' || ad.placement === adFilter.placement;
      return textMatch && placementMatch;
    });
  }, [ads, adFilter]);


  const videoColumns: Column<Video>[] = [
    { header: 'Thumbnail', accessor: (item) => <img src={item.thumbnailUrl} alt={item.title} className="w-24 h-14 object-cover rounded" />, className: 'w-0' },
    { header: 'Title', accessor: 'title' },
    { header: 'Tags', accessor: (item) => <div className="max-w-xs truncate">{ (item.tags || []).join(', ') }</div> },
    { header: 'Actions', className: 'text-right w-0', accessor: (item) => (
      <div className="flex items-center justify-end gap-2">
        <button onClick={() => handleOpenEditVideoModal(item)} className="p-2 rounded-full hover:bg-blue-500/20 text-gray-400 hover:text-blue-400"><EditIcon /></button>
        <button onClick={() => handleDeleteLongVideo(item.id)} className="p-2 rounded-full hover:bg-red-500/20 text-gray-400 hover:text-red-400"><TrashIcon /></button>
      </div>
    )},
  ];

  const shortColumns: Column<Short>[] = [
    { header: 'Thumbnail', accessor: (item) => <img src={item.thumbnailUrl} alt={item.title} className="w-12 h-20 object-cover rounded" />, className: 'w-0' },
    { header: 'Title', accessor: 'title' },
    { header: 'Tags', accessor: (item) => <div className="max-w-xs truncate">{ (item.tags || []).join(', ') }</div> },
    { header: 'Actions', className: 'text-right w-0', accessor: (item) => (
      <div className="flex items-center justify-end gap-2">
        <button onClick={() => handleOpenEditVideoModal(item)} className="p-2 rounded-full hover:bg-blue-500/20 text-gray-400 hover:text-blue-400"><EditIcon /></button>
        <button onClick={() => handleDeleteShort(item.id)} className="p-2 rounded-full hover:bg-red-500/20 text-gray-400 hover:text-red-400"><TrashIcon /></button>
      </div>
    )},
  ];

  const adColumns: Column<Ad>[] = [
    { header: 'Image', accessor: (item) => <img src={item.imageUrl} alt={item.title} className="w-28 h-16 object-cover rounded" />, className: 'w-0' },
    { header: 'Title', accessor: 'title' },
    { header: 'Placement', accessor: 'placement', className: 'capitalize' },
    { header: 'Active Period', accessor: (item) => `${item.startDate || 'Always'} to ${item.endDate || 'Always'}`},
    { header: 'Actions', className: 'text-right w-0', accessor: (item) => (
      <div className="flex items-center justify-end gap-2">
        <button onClick={() => handleOpenEditAdModal(item)} className="p-2 rounded-full hover:bg-blue-500/20 text-gray-400 hover:text-blue-400"><EditIcon /></button>
        <button onClick={() => handleDeleteAd(item.id)} className="p-2 rounded-full hover:bg-red-500/20 text-gray-400 hover:text-red-400"><TrashIcon /></button>
      </div>
    )},
  ];

  const videoForm = (
    <div className="bg-dark-2 p-6 rounded-xl mb-6">
      <h2 className="text-xl font-bold mb-4">Add New Video/Short</h2>
      <form onSubmit={handleAddVideo} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-1">Title</label>
          <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2" required />
        </div>
        <div>
          <label htmlFor="videoUrl" className="block text-sm font-medium text-gray-300 mb-1">Video URL or Link</label>
          <input type="url" id="videoUrl" value={videoUrl} onChange={e => setVideoUrl(e.target.value)} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2" required />
        </div>
        <div>
          <label htmlFor="thumbnailUrl" className="block text-sm font-medium text-gray-300 mb-1">Thumbnail URL</label>
          <input type="url" id="thumbnailUrl" value={thumbnailUrl} onChange={e => setThumbnailUrl(e.target.value)} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2" required />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-1">Description</label>
          <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={4} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2"></textarea>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Tags</label>
          <div className="bg-dark-3 p-3 rounded-lg flex flex-wrap gap-2">
            {allTags.length > 0 ? allTags.map(tag => (
              <button type="button" key={tag} onClick={() => handleTagSelection(tag)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors ${selectedTags.includes(tag) ? 'bg-brand-red text-white' : 'bg-dark-1 hover:bg-dark-3 text-gray-300'}`}>
                {tag}
              </button>
            )) : <p className="text-gray-400 text-sm">No tags available. Add some in the Tags tab.</p>}
          </div>
        </div>
        <div>
          <label htmlFor="videoType" className="block text-sm font-medium text-gray-300 mb-1">Type</label>
          <select id="videoType" value={videoType} onChange={e => setVideoType(e.target.value as 'long' | 'short')} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2">
            <option value="long">Long Video</option>
            <option value="short">Short</option>
          </select>
        </div>
        <button type="submit" className="bg-brand-red hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg">Add Video</button>
      </form>
    </div>
  );

  const adForm = (
    <div className="bg-dark-2 p-6 rounded-xl mb-6">
        <h2 className="text-xl font-bold mb-4">Add New Ad</h2>
        <form onSubmit={handleAddAd} className="space-y-4">
            <div>
                <label htmlFor="adPlacement" className="block text-sm font-medium text-gray-300 mb-1">Placement</label>
                <select id="adPlacement" value={adPlacement} onChange={e => setAdPlacement(e.target.value as 'banner' | 'short')} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2">
                    <option value="banner">Banner (Home/Video Page)</option>
                    <option value="short">Short (In-feed)</option>
                </select>
            </div>
            <div>
              <label htmlFor="adImageUrl" className="block text-sm font-medium text-gray-300 mb-1">Ad Image URL</label>
              <input type="url" id="adImageUrl" value={adImageUrl} onChange={e => setAdImageUrl(e.target.value)} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2" required />
              <p className="text-xs text-gray-400 mt-1.5">
                {adPlacement === 'banner'
                  ? 'Recommended size: 1200x400px (3:1 aspect ratio).'
                  : 'Recommended size: 400x711px (9:16 aspect ratio).'
                }
              </p>
            </div>
            <div>
              <label htmlFor="adTitle" className="block text-sm font-medium text-gray-300 mb-1">Ad Title</label>
              <input type="text" id="adTitle" value={adTitle} onChange={e => setAdTitle(e.target.value)} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2" required />
            </div>
            <div>
              <label htmlFor="adDescription" className="block text-sm font-medium text-gray-300 mb-1">Ad Description</label>
              <input type="text" id="adDescription" value={adDescription} onChange={e => setAdDescription(e.target.value)} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2" />
            </div>
            <div>
              <label htmlFor="adLinkUrl" className="block text-sm font-medium text-gray-300 mb-1">Ad Link URL</label>
              <input type="url" id="adLinkUrl" value={adLinkUrl} onChange={e => setAdLinkUrl(e.target.value)} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2" required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                <label htmlFor="adStartDate" className="block text-sm font-medium text-gray-300 mb-1">Start Date (Optional)</label>
                <input type="date" id="adStartDate" value={adStartDate} onChange={e => setAdStartDate(e.target.value)} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2" />
              </div>
               <div>
                <label htmlFor="adEndDate" className="block text-sm font-medium text-gray-300 mb-1">End Date (Optional)</label>
                <input type="date" id="adEndDate" value={adEndDate} onChange={e => setAdEndDate(e.target.value)} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2" />
              </div>
            </div>
             <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">Add Ad</button>
        </form>
    </div>
  );

  const tagsTabContent = (
    <div className="bg-dark-2 p-6 rounded-xl">
        <h2 className="text-xl font-bold mb-4">Manage Tags</h2>
        <div className="flex items-center gap-2 mb-4">
          <input type="text" value={newTagName} onChange={e => setNewTagName(e.target.value)} placeholder="New tag name"
            className="flex-grow bg-dark-3 border-dark-3 rounded-lg px-3 py-2"/>
          <button type="button" onClick={handleAddTag} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">Add Tag</button>
        </div>
        <div className="flex flex-wrap gap-2">
          {allTags.map(tag => (
            <div key={tag} className="bg-dark-3 pl-3 pr-1 py-1 rounded-full flex items-center gap-2">
              <span className="text-sm">{tag}</span>
              <button type="button" onClick={() => handleDeleteTag(tag)} aria-label={`Delete tag ${tag}`}
                className="text-gray-400 hover:text-white hover:bg-red-500/50 rounded-full p-1 transition-colors">
                <TrashIcon className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Admin Panel</h1>
        <button onClick={handleLogout} className="flex items-center space-x-2 bg-dark-3 hover:bg-brand-red font-semibold px-4 py-2 rounded-lg">
          <LogoutIcon className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </div>

      <AdminTabs activeTab={activeTab} setActiveTab={handleTabChange} />

      <div>
        {activeTab === 'videos' && (
          <div className="space-y-4">
            {showAddFormFor === 'videos' && videoForm}
            <div className="bg-dark-2 p-4 sm:p-6 rounded-xl">
              <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
                <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4">
                  <div className="relative flex-grow">
                    <input type="text" placeholder="Filter by title..." value={videoFilter.text} onChange={e => setVideoFilter(f => ({ ...f, text: e.target.value }))} className="w-full bg-dark-1 border-dark-3 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red" />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><SearchIcon className="h-5 w-5 text-gray-400" /></div>
                  </div>
                  <select value={videoFilter.tag} onChange={e => setVideoFilter(f => ({ ...f, tag: e.target.value }))} className="bg-dark-1 border-dark-3 rounded-lg px-3 py-2 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red">
                    <option value="all">All Tags</option>
                    {allTags.map(tag => <option key={tag} value={tag}>{tag}</option>)}
                  </select>
                </div>
                <button onClick={() => toggleAddForm('videos')} className="w-full sm:w-auto bg-brand-red hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors flex-shrink-0">
                  {showAddFormFor === 'videos' ? 'Close Form' : 'Add New Video'}
                </button>
              </div>
              <DataTable data={filteredLongVideos} columns={videoColumns} />
            </div>
          </div>
        )}
        {activeTab === 'shorts' && (
           <div className="space-y-4">
            {showAddFormFor === 'shorts' && videoForm}
            <div className="bg-dark-2 p-4 sm:p-6 rounded-xl">
              <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
                <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4">
                  <div className="relative flex-grow">
                     <input type="text" placeholder="Filter by title..." value={shortFilter.text} onChange={e => setShortFilter(f => ({ ...f, text: e.target.value }))} className="w-full bg-dark-1 border-dark-3 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red" />
                     <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><SearchIcon className="h-5 w-5 text-gray-400" /></div>
                  </div>
                  <select value={shortFilter.tag} onChange={e => setShortFilter(f => ({ ...f, tag: e.target.value }))} className="bg-dark-1 border-dark-3 rounded-lg px-3 py-2 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red">
                    <option value="all">All Tags</option>
                    {allTags.map(tag => <option key={tag} value={tag}>{tag}</option>)}
                  </select>
                </div>
                <button onClick={() => toggleAddForm('shorts')} className="w-full sm:w-auto bg-brand-red hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors flex-shrink-0">
                  {showAddFormFor === 'shorts' ? 'Close Form' : 'Add New Short'}
                </button>
              </div>
              <DataTable data={filteredShorts} columns={shortColumns} />
            </div>
          </div>
        )}
        {activeTab === 'ads' && (
           <div className="space-y-4">
            {showAddFormFor === 'ads' && adForm}
            <div className="bg-dark-2 p-4 sm:p-6 rounded-xl">
               <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
                <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4">
                  <div className="relative flex-grow">
                     <input type="text" placeholder="Filter by title..." value={adFilter.text} onChange={e => setAdFilter(f => ({ ...f, text: e.target.value }))} className="w-full bg-dark-1 border-dark-3 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red" />
                     <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><SearchIcon className="h-5 w-5 text-gray-400" /></div>
                  </div>
                  <select value={adFilter.placement} onChange={e => setAdFilter(f => ({ ...f, placement: e.target.value as 'all' | 'banner' | 'short' }))} className="bg-dark-1 border-dark-3 rounded-lg px-3 py-2 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red capitalize">
                    <option value="all">All Placements</option>
                    <option value="banner">Banner</option>
                    <option value="short">Short</option>
                  </select>
                </div>
                <button onClick={() => toggleAddForm('ads')} className="w-full sm:w-auto bg-brand-red hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors flex-shrink-0">
                  {showAddFormFor === 'ads' ? 'Close Form' : 'Add New Ad'}
                </button>
              </div>
              <DataTable data={filteredAds} columns={adColumns} />
            </div>
          </div>
        )}
        {activeTab === 'tags' && tagsTabContent}
      </div>

      {editingVideo && <EditVideoModal video={editingVideo} allTags={allTags} onClose={handleCloseModals} onSave={handleUpdateVideo} />}
      {editingAd && <EditAdModal ad={editingAd} onClose={handleCloseModals} onSave={handleUpdateAd} />}
    </div>
  );
};

export default AdminPage;
