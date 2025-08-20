import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, MoreVertical } from 'lucide-react';
import { Comment } from '../../types';
import { mockComments } from '../../data/mockData';
import './Comments.css';

interface CommentsProps {
  videoId: string;
}

const Comments: React.FC<CommentsProps> = ({ videoId }) => {
  const [comments] = useState<Comment[]>(mockComments);
  const [newComment, setNewComment] = useState('');

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      // In a real app, this would submit to an API
      console.log('Submitting comment:', newComment);
      setNewComment('');
    }
  };

  return (
    <div className="comments-section">
      <div className="comments-header">
        <h3 className="comments-count">{comments.length} Comments</h3>
      </div>

      <form className="comment-form" onSubmit={handleSubmitComment}>
        <div className="comment-input-container">
          <div className="user-avatar">
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" 
              alt="Your avatar" 
            />
          </div>
          <div className="comment-input-wrapper">
            <input
              type="text"
              placeholder="Add a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="comment-input"
            />
            <div className="comment-actions">
              <button 
                type="button" 
                className="cancel-button"
                onClick={() => setNewComment('')}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="submit-button"
                disabled={!newComment.trim()}
              >
                Comment
              </button>
            </div>
          </div>
        </div>
      </form>

      <div className="comments-list">
        {comments.map((comment) => (
          <div key={comment.id} className="comment">
            <div className="comment-avatar">
              <img src={comment.user.avatar} alt={comment.user.name} />
            </div>
            
            <div className="comment-content">
              <div className="comment-header">
                <span className="comment-author">{comment.user.name}</span>
                <span className="comment-timestamp">{comment.timestamp}</span>
              </div>
              
              <p className="comment-text">{comment.content}</p>
              
              <div className="comment-actions-bar">
                <button className="comment-action">
                  <ThumbsUp size={16} />
                  <span>{comment.likes}</span>
                </button>
                <button className="comment-action">
                  <ThumbsDown size={16} />
                </button>
                <button className="comment-action reply-button">
                  Reply
                </button>
                <button className="comment-action more-button">
                  <MoreVertical size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Comments;