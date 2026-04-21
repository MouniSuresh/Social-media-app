import React, { createContext, useContext, useState } from 'react';
import api from '../services/api';

const PostContext = createContext();

// Demo initial posts
const DEMO_POSTS = [
  {
    _id: '1',
    author: { _id: '2', name: 'Alice' },
    content: 'Just finished building my first React app! Feels amazing 🚀',
    likes: ['3', '4'],
    comments: [
      { _id: 'c1', author: { name: 'Bob' }, text: 'Great job! Keep it up!', createdAt: new Date().toISOString() }
    ],
    createdAt: new Date(Date.now() - 3600000).toISOString()
  },
  {
    _id: '2',
    author: { _id: '3', name: 'Bob' },
    content: 'Context API + useReducer is so powerful for state management. No need for Redux in small apps!',
    likes: ['1', '2', '4'],
    comments: [],
    createdAt: new Date(Date.now() - 7200000).toISOString()
  }
];

export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState(DEMO_POSTS);
  const [loading, setLoading] = useState(false);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      // In real app: const res = await api.get('/posts');
      // setPosts(res.data);
      // DEMO: already loaded above
    } catch (err) {
      console.error('Error fetching posts:', err);
    } finally {
      setLoading(false);
    }
  };

  const createPost = async (content) => {
    try {
      // In real app: const res = await api.post('/posts', { content });
      // DEMO: create locally
      const newPost = {
        _id: Date.now().toString(),
        author: { _id: '1', name: 'Demo User' },
        content,
        likes: [],
        comments: [],
        createdAt: new Date().toISOString()
      };
      setPosts(prev => [newPost, ...prev]);
      return { success: true };
    } catch (err) {
      return { success: false };
    }
  };

  const deletePost = async (postId) => {
    try {
      // In real app: await api.delete(`/posts/${postId}`);
      setPosts(prev => prev.filter(p => p._id !== postId));
    } catch (err) {
      console.error('Error deleting post:', err);
    }
  };

  const likePost = async (postId, userId) => {
    try {
      // In real app: await api.put(`/posts/${postId}/like`);
      setPosts(prev => prev.map(post => {
        if (post._id !== postId) return post;
        const alreadyLiked = post.likes.includes(userId);
        return {
          ...post,
          likes: alreadyLiked
            ? post.likes.filter(id => id !== userId)
            : [...post.likes, userId]
        };
      }));
    } catch (err) {
      console.error('Error liking post:', err);
    }
  };

  const addComment = async (postId, text) => {
    try {
      // In real app: await api.post(`/posts/${postId}/comment`, { text });
      const newComment = {
        _id: Date.now().toString(),
        author: { name: 'Demo User' },
        text,
        createdAt: new Date().toISOString()
      };
      setPosts(prev => prev.map(post =>
        post._id === postId
          ? { ...post, comments: [...post.comments, newComment] }
          : post
      ));
    } catch (err) {
      console.error('Error adding comment:', err);
    }
  };

  return (
    <PostContext.Provider value={{ posts, loading, fetchPosts, createPost, deletePost, likePost, addComment }}>
      {children}
    </PostContext.Provider>
  );
};

export const usePosts = () => useContext(PostContext);
