import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Post } from '../types';

interface PostContextType {
  posts: Post[];
  addPost: (content: string, emoji: string, author?: string, authorAvatar?: string) => void;
}

const PostContext = createContext<PostContextType | undefined>(undefined);

const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    author: 'Theresa Webb',
    authorAvatar: 'https://i.pravatar.cc/150?img=47',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    emoji: '😟',
    timestamp: '5 mins ago',
    likes: 0,
    comments: 0,
    shares: 0,
  },
  {
    id: '2',
    author: 'John Doe',
    authorAvatar: 'https://i.pravatar.cc/150?img=12',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    emoji: '👍',
    timestamp: '5 mins ago',
    likes: 0,
    comments: 0,
    shares: 0,
  },
  {
    id: '3',
    author: 'Jane Doe',
    authorAvatar: 'https://i.pravatar.cc/150?img=45',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    emoji: '💀',
    timestamp: '5 mins ago',
    likes: 0,
    comments: 0,
    shares: 0,
  },
];

export const PostProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('posts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  const addPost = (
    content: string,
    emoji: string,
    author: string = 'You',
    authorAvatar: string = 'https://i.pravatar.cc/150?img=1'
  ) => {
    const newPost: Post = {
      id: Date.now().toString(),
      author,
      authorAvatar,
      content,
      emoji,
      timestamp: 'just now',
      likes: 0,
      comments: 0,
      shares: 0,
    };
    
    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem('posts', JSON.stringify(updatedPosts));
  };

  return (
    <PostContext.Provider value={{ posts, addPost }}>
      {children}
    </PostContext.Provider>
  );
};

export const usePosts = (): PostContextType => {
  const context = useContext(PostContext);
  if (context === undefined) {
    throw new Error('usePosts must be used within a PostProvider');
  }
  return context;
};

