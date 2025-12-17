import React, { useState } from 'react';
import { Post } from '../types';
import { useAuth } from '../context/AuthContext';
import { AuthModal } from './AuthModal';
import { AiOutlineHeart } from 'react-icons/ai';
import { BiComment } from 'react-icons/bi';
import { FiSend } from 'react-icons/fi';

interface PostCardProps {
  post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const { isAuthenticated } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleInteraction = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
    } else {
      alert('function not implemented');
    }
  };

  return (
    <>
     <div
      className="rounded-2xl border shadow-lg p-2 bg-[#EBEBEB] w-[568px]"
    >
      <div className="w-full mx-auto bg-white rounded-xl border border-gray-200 shadow-sm mb-4 p-6 animate-slide-up">
        <div className="flex items-start gap-4 mb-4">
       
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-2">
            <img
            src={post.authorAvatar}
            alt={post.author}
            className="w-12 h-12 rounded-[8px] object-cover"
          />
          <div className="flex flex-col  mb-2">
              <span className="font-semibold text-black">{post.author}</span>
              <span className="text-gray-500 text-sm">{post.timestamp}</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-[30px] h-[30px] bg-[#F2F2F2] rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-[20px] leading-none">{post.emoji}</span>
              </div>
              <p className="text-gray-700 flex-1">{post.content}</p>
            </div>
          </div>
        </div>
      
      </div>
      <div className="flex items-center gap-6 ml-2">
          <button
            onClick={handleInteraction}
            className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-colors"
          >
            <AiOutlineHeart size={20} />
          </button>
          <button
            onClick={handleInteraction}
            className="flex items-center gap-2 text-gray-500 hover:text-blue-500 transition-colors"
          >
            <BiComment size={20} />
          </button>
          <button
            onClick={handleInteraction}
            className="flex items-center gap-2 text-gray-500 hover:text-green-500 transition-colors"
          >
            <FiSend size={20} />
          </button>
        </div>
        </div>
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </>
  );
};

