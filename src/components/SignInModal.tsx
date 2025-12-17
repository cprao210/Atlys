import React from 'react';
import { Modal } from './Modal';
import { AuthForm } from './AuthForm';

interface SignInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToSignUp: () => void;
}

export const SignInModal: React.FC<SignInModalProps> = ({
  isOpen,
  onClose,
  onSwitchToSignUp,
}) => {
  const handleSuccess = () => {
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <AuthForm
        mode="signin"
        onSuccess={handleSuccess}
        onSwitchMode={onSwitchToSignUp}
        showWrapper={false}
      />
    </Modal>
  );
};


