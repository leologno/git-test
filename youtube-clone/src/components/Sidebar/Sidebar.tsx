import React from 'react';
import { 
  Home, 
  TrendingUp, 
  Music, 
  Film, 
  Gamepad2, 
  Newspaper, 
  Trophy, 
  Lightbulb,
  Settings,
  Flag,
  HelpCircle,
  MessageSquare
} from 'lucide-react';
import './Sidebar.css';

interface SidebarProps {
  isOpen: boolean;
  onItemClick: (category: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onItemClick }) => {
  const mainItems = [
    { icon: Home, label: 'Home', id: 'home' },
    { icon: TrendingUp, label: 'Trending', id: 'trending' },
  ];

  const exploreItems = [
    { icon: Music, label: 'Music', id: 'music' },
    { icon: Film, label: 'Movies', id: 'movies' },
    { icon: Gamepad2, label: 'Gaming', id: 'gaming' },
    { icon: Newspaper, label: 'News', id: 'news' },
    { icon: Trophy, label: 'Sports', id: 'sports' },
    { icon: Lightbulb, label: 'Learning', id: 'learning' },
  ];

  const moreItems = [
    { icon: Settings, label: 'Settings', id: 'settings' },
    { icon: Flag, label: 'Report history', id: 'report' },
    { icon: HelpCircle, label: 'Help', id: 'help' },
    { icon: MessageSquare, label: 'Send feedback', id: 'feedback' },
  ];

  if (!isOpen) {
    return (
      <aside className="sidebar sidebar-collapsed">
        <div className="sidebar-section">
          {mainItems.map((item) => (
            <button
              key={item.id}
              className="sidebar-item sidebar-item-collapsed"
              onClick={() => onItemClick(item.id)}
            >
              <item.icon size={24} />
              <span className="sidebar-label">{item.label}</span>
            </button>
          ))}
        </div>
      </aside>
    );
  }

  return (
    <aside className="sidebar sidebar-expanded">
      <div className="sidebar-section">
        {mainItems.map((item) => (
          <button
            key={item.id}
            className="sidebar-item"
            onClick={() => onItemClick(item.id)}
          >
            <item.icon size={24} />
            <span className="sidebar-label">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="sidebar-divider"></div>

      <div className="sidebar-section">
        <h3 className="sidebar-section-title">Explore</h3>
        {exploreItems.map((item) => (
          <button
            key={item.id}
            className="sidebar-item"
            onClick={() => onItemClick(item.id)}
          >
            <item.icon size={24} />
            <span className="sidebar-label">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="sidebar-divider"></div>

      <div className="sidebar-section">
        {moreItems.map((item) => (
          <button
            key={item.id}
            className="sidebar-item"
            onClick={() => onItemClick(item.id)}
          >
            <item.icon size={24} />
            <span className="sidebar-label">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="sidebar-footer">
        <p className="footer-text">© 2024 VideoTube</p>
      </div>
    </aside>
  );
};

export default Sidebar;