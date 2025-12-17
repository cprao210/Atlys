import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { usePosts } from '../context/PostContext';
import { AuthModal } from './AuthModal';
import { MdMicNone } from "react-icons/md";
import { AiOutlinePlus, AiOutlineDelete } from 'react-icons/ai';
import { BsCameraVideo } from "react-icons/bs";
import {  FiSend } from 'react-icons/fi';
import { MdFormatBold, MdFormatItalic, MdFormatUnderlined } from 'react-icons/md';
import { BsListUl, BsListOl } from 'react-icons/bs';
import { BiCodeAlt } from 'react-icons/bi';
import { TbQuote } from 'react-icons/tb';
export const PostEditor: React.FC = () => {
  const [content, setContent] = useState('');
  const [emoji, setEmoji] = useState('😊');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const { addPost } = usePosts();

  const handleNotImplemented = () => {
    alert('function not implemented');
  };

  const handlePublish = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }

    if (content.trim()) {
      const username = user?.username || 'You';
      const authorName = username.charAt(0).toUpperCase() + username.slice(1);
      const authorAvatar = `https://i.pravatar.cc/150?u=${user?.email || 'default'}`;
      addPost(content.trim(), emoji, authorName, authorAvatar);
      setContent('');
      setEmoji('😊');
    }
  };

  const handleInteraction = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
    }
  };

  const emojis = ['😊', '👍', '💀', '😄','❤️'];
  const emojiPickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        emojiPickerRef.current &&
        !emojiPickerRef.current.contains(event.target as Node)
      ) {
        setShowEmojiPicker(false);
      }
    };

    if (showEmojiPicker) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showEmojiPicker]);

  return (
    <>
         <div
      className="rounded-2xl border shadow-lg p-2 bg-[#EBEBEB] max-w-[568px] mx-auto"
    >
      <div className="w-full max-w-2xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm ">
       
        <div className="flex items-center justify-between p-2 border-b border-gray-200">
          <div className="flex items-center gap-2 bg-[#EBEBEB] p-1 rounded-[10px]">
            <select className="px-3 py-1.5 bg-white border border-gray-300 rounded text-sm text-gray-700">
              <option>Paragraph</option>
            </select>
            <button
              onClick={handleNotImplemented}
              className="w-8 h-8 bg-white hover:bg-gray-300 rounded flex items-center justify-center text-gray-700"
            >
              <MdFormatBold size={16} />
            </button>
            <button
              onClick={handleNotImplemented}
              className="w-8 h-8 hover:bg-gray-100 rounded flex items-center justify-center text-gray-700"
            >
              <MdFormatItalic size={16} />
            </button>
            <button
              onClick={handleNotImplemented}
              className="w-8 h-8   hover:bg-gray-100 rounded flex items-center justify-center text-gray-700"
            >
              <MdFormatUnderlined size={16} />
            </button>
            <div className="w-px h-6 bg-gray-300 mx-1"></div>
            <button
              onClick={handleNotImplemented}
              className="w-8 h-8   hover:bg-gray-100 rounded flex items-center justify-center text-gray-700"
            >
              <BsListUl size={16} />
            </button>
            <button
              onClick={handleNotImplemented}
              className="w-8 h-8   hover:bg-gray-100 rounded flex items-center justify-center text-gray-700"
            >
              <BsListOl size={16} />
            </button>
            <div className="w-px h-6 bg-gray-300 mx-1"></div>
            <button
              onClick={handleNotImplemented}
              className="px-2 py-1   hover:bg-gray-100 rounded text-sm text-gray-700"
            >
              <TbQuote />
            </button>
            <button
              onClick={handleNotImplemented}
              className="w-8 h-8   hover:bg-gray-100 rounded flex items-center justify-center text-gray-700"
            >
              <BiCodeAlt size={16} />
            </button>
          </div>
          <button
            onClick={handleNotImplemented}
            className="w-8 h-8 bg-red-50 hover:bg-red-100 rounded flex items-center justify-center text-red-500"
          >
            <AiOutlineDelete size={18} />
          </button>
        </div>

        {/* Text Area */}
        <div className="p-4">
          <div className="flex items-start gap-3">
            <div className="relative" ref={emojiPickerRef}>
              <button
                onClick={() => {
                  if (!isAuthenticated) {
                    handleInteraction();
                  } else {
                    setShowEmojiPicker(!showEmojiPicker);
                  }
                }}
                className="text-2xl cursor-pointer hover:scale-110 transition-transform"
              >
                {emoji}
              </button>
              {isAuthenticated && showEmojiPicker && (
                <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-2 z-10 flex animate-scale-in">
                  {emojis.map((e) => (
                    <button
                      key={e}
                      onClick={() => {
                        setEmoji(e);
                        setShowEmojiPicker(false);
                      }}
                      className="text-xl hover:scale-125 transition-transform p-1"
                    >
                      {e}
                    </button>
                  ))}
                </div>
               )} 
            </div>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onFocus={handleInteraction}
              onClick={() => setShowEmojiPicker(false)}
              placeholder="How are you feeling today?"
              className="flex-1 resize-none border-none outline-none text-gray-700 placeholder-gray-400 min-h-[100px]"
              rows={4}
            />
          </div>
        </div>


        <div className="flex items-center justify-between p-3 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <button
              onClick={handleNotImplemented}
              className=" hover:text-gray-700 transition-colors bg-[#F2F2F2] p-2 rounded-[8px]"
            >
              <AiOutlinePlus size={20} />
            </button>
            <button
              onClick={handleNotImplemented}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              <MdMicNone size={20} />
            </button>
            <button
              onClick={handleNotImplemented}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              <BsCameraVideo size={20} />
            </button>
          </div>
          <button
            onClick={handlePublish}
            className=" text-primary px-4 py-2 rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <FiSend size={20} />
          </button>
        </div>
      </div>
      </div>
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </>
  );
};

