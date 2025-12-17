import React, { useState } from 'react';
import { SignInModal } from './SignInModal';
import { SignUpModal } from './SignUpModal';
import { AuthModalType } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialType?: AuthModalType;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialType = 'signin',
}) => {
  const [type, setType] = useState<AuthModalType>(initialType);

  const handleClose = () => {
    setType(initialType);
    onClose();
  };

  return (
    <>
      <SignInModal
        isOpen={isOpen && type === 'signin'}
        onClose={handleClose}
        onSwitchToSignUp={() => setType('signup')}
      />
      <SignUpModal
        isOpen={isOpen && type === 'signup'}
        onClose={handleClose}
        onSwitchToSignIn={() => setType('signin')}
      />
    </>
  );
};


