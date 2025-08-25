import type { TextareaHTMLAttributes } from 'react';
import { useEffect, useRef, useState } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = ({ label, error, className, rows = 3, style, ...props }: TextareaProps) => {
  const [height, setHeight] = useState<number | undefined>(undefined);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleInput = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'; // сброс высоты
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`; // установка под контент
      setHeight(textareaRef.current.scrollHeight);
    }
  };

  useEffect(() => {
    handleInput(); // подстраиваем при первом рендере
  }, []);

  const textareaId = props.id || `textarea-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={textareaId} className="block mb-1 text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        ref={textareaRef}
        rows={rows}
        className={`border rounded-xl p-2 w-full focus:outline-none focus:ring-2 ${
          error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
        } ${className || ''}`}
        style={{ height, ...style }}
        onInput={handleInput}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};
