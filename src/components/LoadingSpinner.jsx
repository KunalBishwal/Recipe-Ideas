import React from 'react';

export const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin" />
        <div
          className="absolute inset-0 w-16 h-16 border-4 border-transparent border-b-green-400 rounded-full animate-spin"
          style={{ animationDelay: '0.15s', animationDuration: '1.2s' }}
        />
      </div>
      <p className="mt-4 text-gray-600 font-medium">Searching for delicious recipes...</p>
    </div>
  );
};
