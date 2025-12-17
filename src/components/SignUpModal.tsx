import React from 'react';
import { Modal } from './Modal';
import { AuthForm } from './AuthForm';

interface SignUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToSignIn: () => void;
}

export const SignUpModal: React.FC<SignUpModalProps> = ({
  isOpen,
  onClose,
  onSwitchToSignIn,
}) => {
  const handleSuccess = () => {
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <AuthForm
        mode="signup"
        onSuccess={handleSuccess}
        onSwitchMode={onSwitchToSignIn}
        showWrapper={false}
      />
    </Modal>
  );
};


