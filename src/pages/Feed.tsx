import React from 'react';
import { PostEditor } from '../components/PostEditor';
import { PostCard } from '../components/PostCard';
import { usePosts } from '../context/PostContext';

export const Feed: React.FC = () => {
  const { posts } = usePosts();

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      <div className="container mx-auto px-4 pt-6">
        <PostEditor />
        <div className="space-y-4 flex flex-col items-center mt-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
};


