import React from 'react';
import { VideoCameraIcon, ShortsIcon, MegaphoneIcon, TagIcon } from './Icons';

type Tab = 'videos' | 'shorts' | 'ads' | 'tags';

interface AdminTabsProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const tabsConfig = [
  { id: 'videos' as Tab, label: 'Videos', icon: <VideoCameraIcon /> },
  { id: 'shorts' as Tab, label: 'Shorts', icon: <ShortsIcon /> },
  { id: 'ads' as Tab, label: 'Ads', icon: <MegaphoneIcon /> },
  { id: 'tags' as Tab, label: 'Tags', icon: <TagIcon /> },
];

const AdminTabs: React.FC<AdminTabsProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="border-b border-dark-3 mb-6">
      <nav className="-mb-px flex space-x-2 sm:space-x-6 overflow-x-auto scrollbar-hide" aria-label="Tabs">
        {tabsConfig.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex items-center gap-2 whitespace-nowrap py-4 px-2 sm:px-4 border-b-2 font-medium text-sm
              transition-colors
              ${
                activeTab === tab.id
                  ? 'border-brand-red text-brand-red'
                  : 'border-transparent text-gray-400 hover:text-white hover:border-gray-500'
              }
            `}
          >
            {React.cloneElement(tab.icon, { className: 'h-5 w-5' })}
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default AdminTabs;