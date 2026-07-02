import React from 'react';

const SkeletonLoader = ({ type = 'text', count = 1, className = '' }) => {
  const base = 'bg-gradient-to-r from-slate-100 via-slate-200 to-slate-100 bg-[length:400%_100%] animate-pulse rounded';

  const types = {
    text: 'h-4 w-full rounded-md',
    title: 'h-7 w-2/3 rounded-md',
    avatar: 'h-10 w-10 rounded-full',
    card: 'h-32 w-full rounded-2xl',
    button: 'h-10 w-24 rounded-xl',
    chat: 'h-16 w-3/4 rounded-2xl',
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`${base} ${types[type]}`} />
      ))}
    </div>
  );
};

export default SkeletonLoader;
