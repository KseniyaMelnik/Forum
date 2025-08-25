import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  tooltip?: string;
}

export const Button = ({
  children,
  variant = 'primary',
  className = '',
  tooltip,
  ...props
}: ButtonProps) => {
  const base =
    'px-4 py-2 rounded-xl transition focus:outline-none outline-none focus:ring-0 active:outline-none cursor-pointer relative group';
  const colors = {
    primary: 'bg-gray-800 hover:bg-gray-700',
    secondary: 'bg-gray-200 text-black hover:bg-gray-300',
    danger: 'bg-red-500 text-white hover:bg-red-600',
  };

  return (
    <button className={`${base} ${colors[variant]} ${className}`} {...props}>
      {children}

      {tooltip && (
        <span className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-gray-700 text-white text-sm px-2 py-1 rounded shadow-lg whitespace-nowrap z-50 opacity-0 scale-95 transition-all duration-300 ease-out pointer-events-none group-hover:opacity-100 group-hover:scale-100">
          {tooltip}
        </span>
      )}
    </button>
  );
};
