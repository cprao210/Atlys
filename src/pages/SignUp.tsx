import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AuthForm } from '../components/AuthForm';

export const SignUp: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleSuccess = () => {
    navigate('/');
  };

  const handleSwitchMode = () => {
    navigate('/signin');
  };

  return (
    <AuthForm
      mode="signup"
      onSuccess={handleSuccess}
      onSwitchMode={handleSwitchMode}
      showWrapper={true}
    />
  );
};


