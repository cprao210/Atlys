import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  className = '',
  style,
  ...props
}) => {
  // Extract margin classes for wrapper, rest for input
  const marginMatch = className.match(/\bmb-\d+\b/);
  const wrapperMargin = marginMatch ? marginMatch[0] : 'mb-4';
  const inputClasses = `w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${className.replace(/\bmb-\d+\b/, '').trim()}`;
  
  const inputStyle = {
    backgroundColor: '#EBEBEB',
    border: 'none',
    ...style,
  };

  return (
    <div className={wrapperMargin}>
      {label && (
        <label
          htmlFor={props.id}
          className="block text-sm font-semibold text-gray-900 mb-2"
        >
          {label}
        </label>
      )}
      <input
        className={inputClasses}
        style={inputStyle}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
};

