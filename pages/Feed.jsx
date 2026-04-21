import React, { useState, useEffect } from 'react';
import PostCard from '../components/PostCard';
import { usePosts } from '../context/PostContext';
import { useAuth } from '../context/AuthContext';

const styles = {
  page: {
    maxWidth: '600px',
    margin: '24px auto',
    padding: '0 12px'
  },
  createBox: {
    background: '#fff',
    borderRadius: '10px',
    padding: '16px',
    marginBottom: '16px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  },
  textarea: {
    width: '100%',
    minHeight: '80px',
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '15px',
    resize: 'none',
    outline: 'none',
    fontFamily: 'inherit'
  },
  postBtn: {
    marginTop: '10px',
    background: '#1877f2',
    color: '#fff',
    border: 'none',
    padding: '8px 24px',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
    float: 'right'
  },
  clearfix: {
    clear: 'both'
  },
  loading: {
    textAlign: 'center',
    padding: '40px',
    color: '#65676b'
  },
  empty: {
    textAlign: 'center',
    padding: '40px',
    color: '#65676b',
    background: '#fff',
    borderRadius: '10px'
  }
};

const Feed = () => {
  const [content, setContent] = useState('');
  const { posts, loading, fetchPosts, createPost } = usePosts();
  const { user } = useAuth();

  useEffect(() => {
    fetchPosts();
  }, []);

  const handlePost = async () => {
    if (!content.trim()) return;
    await createPost(content.trim());
    setContent('');
  };

  return (
    <div style={styles.page}>
      {/* Create Post Box */}
      <div style={styles.createBox}>
        <textarea
          style={styles.textarea}
          placeholder={`What's on your mind, ${user?.name?.split(' ')[0]}?`}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button style={styles.postBtn} onClick={handlePost}>Post</button>
        <div style={styles.clearfix} />
      </div>

      {/* Posts List */}
      {loading ? (
        <div style={styles.loading}>Loading posts...</div>
      ) : posts.length === 0 ? (
        <div style={styles.empty}>No posts yet. Be the first to post!</div>
      ) : (
        posts.map(post => <PostCard key={post._id} post={post} />)
      )}
    </div>
  );
};

export default Feed;
