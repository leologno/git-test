import React from 'react';
import VideoPlayer from '../../components/VideoPlayer/VideoPlayer';
import Comments from '../../components/Comments/Comments';
import VideoCard from '../../components/VideoCard/VideoCard';
import { Video } from '../../types';
import { mockVideos } from '../../data/mockData';
import './Watch.css';

interface WatchProps {
  videoId: string;
  onVideoClick: (videoId: string) => void;
}

const Watch: React.FC<WatchProps> = ({ videoId, onVideoClick }) => {
  const currentVideo = mockVideos.find(video => video.id === videoId);
  const relatedVideos = mockVideos.filter(video => video.id !== videoId).slice(0, 8);

  if (!currentVideo) {
    return (
      <div className="watch-container">
        <div className="video-not-found">
          <h2>Video not found</h2>
          <p>The video you're looking for doesn't exist or has been removed.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="watch-container">
      <div className="watch-content">
        <div className="main-content">
          <VideoPlayer video={currentVideo} />
          <Comments videoId={videoId} />
        </div>
        
        <div className="sidebar-content">
          <div className="related-videos">
            <h3 className="related-title">Related Videos</h3>
            <div className="related-videos-list">
              {relatedVideos.map((video) => (
                <div key={video.id} className="related-video-item">
                  <VideoCard video={video} onClick={onVideoClick} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Watch;