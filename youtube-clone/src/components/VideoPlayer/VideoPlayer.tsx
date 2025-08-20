import React from 'react';
import { ThumbsUp, ThumbsDown, Share, Download, MoreHorizontal, CheckCircle } from 'lucide-react';
import { Video } from '../../types';
import { formatViews, formatSubscribers } from '../../utils/formatters';
import './VideoPlayer.css';

interface VideoPlayerProps {
  video: Video;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ video }) => {
  return (
    <div className="video-player-container">
      <div className="video-player">
        <video 
          controls 
          poster={video.thumbnail}
          className="video-element"
        >
          <source src={video.url} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      <div className="video-info-section">
        <h1 className="video-title">{video.title}</h1>
        
        <div className="video-actions">
          <div className="video-stats">
            <span>{formatViews(video.views)}</span>
            <span className="upload-date">{video.uploadDate}</span>
          </div>
          
          <div className="action-buttons">
            <button className="action-button">
              <ThumbsUp size={20} />
              <span>Like</span>
            </button>
            <button className="action-button">
              <ThumbsDown size={20} />
              <span>Dislike</span>
            </button>
            <button className="action-button">
              <Share size={20} />
              <span>Share</span>
            </button>
            <button className="action-button">
              <Download size={20} />
              <span>Download</span>
            </button>
            <button className="action-button more-button">
              <MoreHorizontal size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="channel-info-section">
        <div className="channel-details">
          <div className="channel-avatar">
            <img src={video.channel.avatar} alt={video.channel.name} />
          </div>
          
          <div className="channel-info">
            <div className="channel-name-container">
              <h3 className="channel-name">
                {video.channel.name}
                {video.channel.verified && (
                  <CheckCircle size={16} className="verified-icon" />
                )}
              </h3>
              <p className="subscriber-count">
                {formatSubscribers(video.channel.subscribers)}
              </p>
            </div>
          </div>
          
          <button className="subscribe-button">Subscribe</button>
        </div>
        
        <div className="video-description">
          <p>{video.description}</p>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;