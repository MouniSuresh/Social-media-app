import React, { useState } from 'react';
import LikeButton from './LikeButton';
import CommentBox from './CommentBox';
import { usePosts } from '../context/PostContext';
import { useAuth } from '../context/AuthContext';

const styles = {
  card: {
    background: '#fff',
    borderRadius: '10px',
    marginBottom: '16px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    overflow: 'hidden'
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 16px'
  },
  authorRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  avatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    background: '#1877f2',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    fontSize: '16px'
  },
  authorName: {
    fontWeight: 600,
    fontSize: '14px',
    color: '#050505'
  },
  timestamp: {
    fontSize: '12px',
    color: '#65676b'
  },
  deleteBtn: {
    background: 'none',
    border: 'none',
    color: '#e74c3c',
    cursor: 'pointer',
    fontSize: '18px',
    padding: '4px 8px',
    borderRadius: '6px'
  },
  content: {
    padding: '0 16px 12px',
    fontSize: '15px',
    lineHeight: '1.5',
    color: '#1c1e21'
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    padding: '4px 8px',
    borderTop: '1px solid #e4e6eb'
  },
  commentToggle: {
    background: 'none',
    border: 'none',
    color: '#65676b',
    fontSize: '14px',
    padding: '6px 12px',
    borderRadius: '6px',
    cursor: 'pointer'
  },
  commentSection: {
    padding: '0 16px 12px'
  }
};

const formatTime = (dateStr) => {
  const diff = Math.floor((Date.now() - new Date(dateStr)) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return new Date(dateStr).toLocaleDateString();
};

const PostCard = ({ post }) => {
  const [showComments, setShowComments] = useState(false);
  const { deletePost } = usePosts();
  const { user } = useAuth();

  const isOwner = user && post.author._id === user.id;

  return (
    <div style={styles.card}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.authorRow}>
          <div style={styles.avatar}>
            {post.author.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div style={styles.authorName}>{post.author.name}</div>
            <div style={styles.timestamp}>{formatTime(post.createdAt)}</div>
          </div>
        </div>
        {isOwner && (
          <button style={styles.deleteBtn} onClick={() => deletePost(post._id)} title="Delete post">
            🗑
          </button>
        )}
      </div>

      {/* Content */}
      <div style={styles.content}>{post.content}</div>

      {/* Actions Bar */}
      <div style={styles.actions}>
        <LikeButton postId={post._id} likes={post.likes} />
        <button
          style={styles.commentToggle}
          onClick={() => setShowComments(!showComments)}
        >
          💬 Comment {post.comments.length > 0 && `(${post.comments.length})`}
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div style={styles.commentSection}>
          <CommentBox postId={post._id} comments={post.comments} />
        </div>
      )}
    </div>
  );
};

export default PostCard;
