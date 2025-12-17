import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'text';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  fullWidth = false,
  className = '',
  children,
  style,
  ...props
}) => {
  const baseClasses = 'py-3 rounded-lg font-medium transition-opacity';
  
  const variantClasses = {
    primary: 'bg-primary text-white hover:opacity-90',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
    text: 'text-primary hover:underline bg-transparent',
  };

  const widthClass = fullWidth ? 'w-full' : '';
  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${widthClass} ${className}`;

  // Only apply default text color if no custom style is provided
  const defaultStyle = variant === 'text' && !style ? { color: '#665EEF' } : undefined;
  const finalStyle = style || defaultStyle;

  return (
    <button
      className={combinedClasses}
      style={finalStyle}
      {...props}
    >
      {children}
    </button>
  );
};

