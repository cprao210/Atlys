import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from '../Assets/Logo.svg';
import { PiSignInBold } from "react-icons/pi";

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, signOut } = useAuth();

  const isAuthPage = location.pathname === '/signin' || location.pathname === '/signup';

  const handleLoginClick = () => {
    navigate('/signin');
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  const handleLogoClick = () => {
    navigate('/');
  };

  return (
    <header className="w-full px-6 py-4 flex items-center justify-between bg-white">
      <div 
        className="flex items-center gap-3 cursor-pointer"
        onClick={handleLogoClick}
      >
        <img src={Logo} alt="Logo" className="w-8 h-8" />
        <span className="text-xl font-semibold text-black">foo-rum</span>
      </div>
      
      <div className="flex items-center gap-4">
        {isAuthenticated ? (
          <button
            onClick={signOut}
            className="px-4 py-2 text-black hover:opacity-70 bg-transparent hover:no-underline"
          >
            Sign Out
          </button>
        ) : isAuthPage ? (
          <button
            onClick={handleBackToHome}
            className="px-4 py-2 text-black hover:opacity-70 flex items-center gap-2 bg-transparent hover:no-underline"
          >
            Back to home
          </button>
        ) : (
          <button
            onClick={handleLoginClick}
            className="px-4 py-2 text-black hover:opacity-70 flex items-center gap-2 bg-transparent hover:no-underline"
          >
            Login
            <PiSignInBold />
          </button>
        )}
      </div>
    </header>
  );
};


