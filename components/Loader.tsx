
import React from 'react';

interface LoaderProps {
  message: string;
}

export const Loader: React.FC<LoaderProps> = ({ message }) => {
  return (
    <div className="mt-12 flex flex-col items-center justify-center space-y-4 p-8 bg-brand-surface/50 rounded-xl">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-brand-orange-light"></div>
      <p className="text-lg text-white font-semibold">{message}</p>
    </div>
  );
};
