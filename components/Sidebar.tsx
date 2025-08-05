import React from 'react';
import { NavLink } from 'react-router-dom';
import { HomeIcon, ShortsIcon, CogIcon } from './Icons';

interface SidebarProps {
  isOpen: boolean;
}

const NavItem: React.FC<{ to: string; icon: React.ReactNode; label: string; isOpen: boolean }> = ({ to, icon, label, isOpen }) => {
  const baseClasses = "flex items-center px-4 py-3 rounded-lg hover:bg-dark-2 transition-colors";
  const activeClasses = "bg-dark-3";

  return (
    <NavLink 
      to={to} 
      className={({ isActive }) => `${baseClasses} ${isActive ? activeClasses : ''} ${!isOpen ? 'justify-center' : ''}`}
    >
      {icon}
      {isOpen && <span className="ml-4 text-sm font-medium">{label}</span>}
    </NavLink>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  return (
    <aside className={`fixed top-16 bottom-0 z-40 bg-dark-1 transition-all duration-300 ease-in-out ${isOpen ? 'w-60' : 'w-20'}`}>
      <nav className="p-2 space-y-2">
        <NavItem to="/" icon={<HomeIcon />} label="Home" isOpen={isOpen} />
        <NavItem to="/shorts" icon={<ShortsIcon />} label="Shorts" isOpen={isOpen} />
        <hr className="border-dark-3 my-2" />
        <NavItem to="/admin" icon={<CogIcon />} label="Admin" isOpen={isOpen} />
      </nav>
    </aside>
  );
};

export default Sidebar;