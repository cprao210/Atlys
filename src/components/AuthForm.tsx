import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Input, Button } from './common';
import { PiSignInBold } from "react-icons/pi";

interface AuthFormProps {
  mode: 'signin' | 'signup';
  onSuccess?: () => void;
  onSwitchMode?: () => void;
  showWrapper?: boolean;
}

export const AuthForm: React.FC<AuthFormProps> = ({
  mode,
  onSuccess,
  onSwitchMode,
  showWrapper = true,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');
  const [error, setError] = useState('');
  const { signIn, signUp } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'signin') {
      if (!email || !password) {
        setError('Please fill in all fields');
        return;
      }

      if (signIn(email, password)) {
        setEmail('');
        setPassword('');
        onSuccess?.();
      } else {
        setError('Invalid email or password');
      }
    } else {
      if (!email || !password || !repeatPassword) {
        setError('Please fill in all fields');
        return;
      }

      if (password !== repeatPassword) {
        setError('Passwords do not match');
        return;
      }

      if (signUp(email, password, repeatPassword)) {
        setEmail('');
        setPassword('');
        setRepeatPassword('');
        onSuccess?.();
      } else {
        setError('Email already exists or invalid input');
      }
    }
  };

  const formContent = (
    <>
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 bg-[#F8F8F8] rounded-full flex items-center justify-center mb-4">
          <PiSignInBold />
        </div>

        <h2 className="text-2xl font-bold text-black mb-2">
          {mode === 'signin' ? 'Sign in to continue' : 'Create an account to continue'}
        </h2>
        <p className="text-gray-600 text-sm mb-6 text-center">
          {mode === 'signin'
            ? 'Sign in to access all the features on this app.'
            : 'Create an account to access all the features on this app.'}
        </p>

        <form onSubmit={handleSubmit} className="w-full">
          <Input
            id="email"
            type="text"
            label="Email or username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email or username"
            className="mb-4"
          />

          <Input
            id="password"
            type="password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className={mode === 'signup' ? 'mb-4' : 'mb-6'}
          />

          {mode === 'signup' && (
            <Input
              id="repeatPassword"
              type="password"
              label="Repeat password"
              value={repeatPassword}
              onChange={(e) => setRepeatPassword(e.target.value)}
              placeholder="Enter your password again"
              className="mb-6"
            />
          )}

          {error && (
            <div className="mb-4 text-red-500 text-sm text-center">{error}</div>
          )}

          <Button
            type="submit"
            fullWidth
            className="mb-4"
          >
            {mode === 'signin' ? 'Sign In' : 'Sign Up'}
          </Button>
        </form>
      </div>
   
    </>
  );

  const borderWrapper = (
    <div
      className="rounded-2xl border max-w-md w-full shadow-lg p-4 bg-[#EBEBEB]"
    >
      <div className="bg-white rounded-2xl p-8">
        {formContent}
      </div>
      <p className="text-center text-sm text-gray-600 pt-[14px]">
        {mode === 'signin' ? (
          <>
            Do not have an account?{' '}
            <Button
              type="button"
              variant="text"
              onClick={onSwitchMode}
              className="p-0"
            >
              Sign Up
            </Button>
          </>
        ) : (
          <>
            Already have an account?{' '}
            <Button
              type="button"
              variant="text"
              onClick={onSwitchMode}
              className="p-0"
            >
              Sign In
            </Button>
          </>
        )}
      </p>
    </div>
  );

  if (showWrapper) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 backdrop-blur-sm">
        {borderWrapper}
      </div>
    );
  }

  return borderWrapper;
  


};

