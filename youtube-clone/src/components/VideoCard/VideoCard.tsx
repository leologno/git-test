import React from 'react';
import { CheckCircle } from 'lucide-react';
import { Video } from '../../types';
import { formatViews, truncateText } from '../../utils/formatters';
import './VideoCard.css';

interface VideoCardProps {
  video: Video;
  onClick: (videoId: string) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, onClick }) => {
  return (
    <div className="video-card" onClick={() => onClick(video.id)}>
      <div className="video-thumbnail">
        <img src={video.thumbnail} alt={video.title} />
        <span className="video-duration">{video.duration}</span>
      </div>
      
      <div className="video-info">
        <div className="channel-avatar">
          <img src={video.channel.avatar} alt={video.channel.name} />
        </div>
        
        <div className="video-details">
          <h3 className="video-title">
            {truncateText(video.title, 60)}
          </h3>
          
          <div className="channel-info">
            <span className="channel-name">
              {video.channel.name}
              {video.channel.verified && (
                <CheckCircle size={12} className="verified-icon" />
              )}
            </span>
          </div>
          
          <div className="video-metadata">
            <span>{formatViews(video.views)}</span>
            <span className="separator">•</span>
            <span>{video.uploadDate}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;