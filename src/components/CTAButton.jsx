import React from 'react';

const CTAButton = ({ children, onClick, variant = 'primary', disabled = false, className = '' }) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return 'bg-white text-primary border-2 border-primary hover:bg-primary/5';
      case 'ghost':
        return 'bg-transparent text-primary hover:bg-primary/10';
      default:
        return 'bg-primary text-white hover:bg-primary/80';
    }
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ease-out ${getVariantStyles()} ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`}
    >
      {children}
    </button>
  );
};

export default CTAButton;