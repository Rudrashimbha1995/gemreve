import React from 'react';

export interface EnterpriseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  label?: string;
  arrow?: string | boolean;
  size?: 'default' | 'sm' | 'full';
  className?: string;
}

export const EnterpriseButton: React.FC<EnterpriseButtonProps> = ({
  children,
  label = 'Contact Our Enterprise Team',
  arrow = '→',
  size = 'default',
  className = '',
  ...props
}) => {
  const sizeClasses = size === 'sm' 
    ? 'enterprise-btn-sm' 
    : size === 'full' 
      ? 'enterprise-btn w-full !min-w-0' 
      : 'enterprise-btn';

  return (
    <button 
      className={`${sizeClasses} ${className}`}
      {...props}
    >
      <span>{children || label}</span>
      {arrow && (
        <span className="arrow">
          {typeof arrow === 'string' ? arrow : '→'}
        </span>
      )}
    </button>
  );
};

export default EnterpriseButton;
