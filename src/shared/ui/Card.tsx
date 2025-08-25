import clsx from 'clsx';
import type { HTMLAttributes } from 'react';

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={clsx(
        'flex-1 w-full bg-gray-800 shadow-lg rounded-2xl p-4 sm:p-6 border border-gray-700',
        className,
      )}
      {...props}
    />
  );
}
