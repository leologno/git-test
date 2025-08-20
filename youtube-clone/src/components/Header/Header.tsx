import React, { useState } from 'react';
import { Search, Menu, Mic, Bell, User, Video } from 'lucide-react';
import './Header.css';

interface HeaderProps {
  onMenuClick: () => void;
  onSearch: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick, onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-button" onClick={onMenuClick}>
          <Menu size={24} />
        </button>
        <div className="logo">
          <Video size={32} className="logo-icon" />
          <span className="logo-text">VideoTube</span>
        </div>
      </div>

      <div className="header-center">
        <form className="search-form" onSubmit={handleSearch}>
          <div className="search-container">
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-button">
              <Search size={20} />
            </button>
          </div>
          <button type="button" className="mic-button">
            <Mic size={20} />
          </button>
        </form>
      </div>

      <div className="header-right">
        <button className="icon-button">
          <Video size={24} />
        </button>
        <button className="icon-button">
          <Bell size={24} />
        </button>
        <button className="profile-button">
          <User size={24} />
        </button>
      </div>
    </header>
  );
};

export default Header;