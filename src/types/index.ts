export interface User {
  email: string;
  username: string;
}

export interface Post {
  id: string;
  author: string;
  authorAvatar: string;
  content: string;
  emoji: string;
  timestamp: string;
  likes: number;
  comments: number;
  shares: number;
}

export type AuthModalType = 'signin' | 'signup' | null;


