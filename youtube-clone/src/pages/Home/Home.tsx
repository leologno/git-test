import React, { useState, useEffect } from 'react';
import VideoCard from '../../components/VideoCard/VideoCard';
import { Video } from '../../types';
import { mockVideos } from '../../data/mockData';
import './Home.css';

interface HomeProps {
  searchQuery?: string;
  category?: string;
  onVideoClick: (videoId: string) => void;
}

const Home: React.FC<HomeProps> = ({ searchQuery, category, onVideoClick }) => {
  const [videos, setVideos] = useState<Video[]>(mockVideos);
  const [filteredVideos, setFilteredVideos] = useState<Video[]>(mockVideos);

  useEffect(() => {
    let filtered = videos;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(video =>
        video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        video.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        video.channel.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category (simplified - in a real app this would be more sophisticated)
    if (category && category !== 'home') {
      // For demo purposes, just show all videos for any category
      // In a real app, videos would have category tags
      filtered = filtered;
    }

    setFilteredVideos(filtered);
  }, [searchQuery, category, videos]);

  return (
    <div className="home-container">
      <div className="video-grid">
        {filteredVideos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            onClick={onVideoClick}
          />
        ))}
      </div>
      
      {filteredVideos.length === 0 && (
        <div className="no-results">
          <h3>No videos found</h3>
          <p>Try adjusting your search or browsing different categories.</p>
        </div>
      )}
    </div>
  );
};

export default Home;