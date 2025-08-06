import React from 'react';
import './Button.css';

const Button = ({ children, variant = 'primary', size = 'medium', ...props }) => {
  const buttonClass = `btn btn-${variant} btn-${size}`;
  
  return (
    <button className={buttonClass} {...props}>
      {children}
    </button>
  );
};

export default Button;