import React from 'react';
import { FaChevronDown } from 'react-icons/fa';

interface SelectRootProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  variant?: 'primary' | 'secondary' | 'danger';
}

const SelectRoot = ({
  children,
  variant = 'primary',
  className = '',
  ...props
}: SelectRootProps) => {
  const base =
    'py-2 px-6 rounded-xl flex flex-col transition focus:outline-none focus:ring w-full appearance-none';

  const colors = {
    primary: 'bg-gray-800 border border-gray-700 text-gray-100 focus:ring-2 focus:ring-indigo-500',
    secondary: 'bg-gray-700 border border-gray-600 text-gray-100 focus:ring-2 focus:ring-gray-400',
    danger: 'bg-gray-800 border border-red-500 text-red-300 focus:ring-2 focus:ring-red-400',
  };

  return (
    <div className="relative w-full ">
      <select className={`${base} ${colors[variant]} ${className}`} {...props}>
        {children}
      </select>
      <FaChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
    </div>
  );
};

type SelectOptionProps = React.OptionHTMLAttributes<HTMLOptionElement>;

const SelectOption = ({ children, ...props }: SelectOptionProps) => {
  return <option {...props}>{children}</option>;
};

export const Select = Object.assign(SelectRoot, {
  Option: SelectOption,
});
