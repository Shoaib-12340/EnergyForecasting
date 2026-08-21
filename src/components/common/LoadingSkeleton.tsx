import React from 'react';

interface LoadingSkeletonProps {
  type?: 'card' | 'chart' | 'table' | 'text';
  count?: number;
  className?: string;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  type = 'card',
  count = 1,
  className = '',
}) => {
  return (
    <div className={`animate-pulse space-y-3 ${className}`}>
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx}>
          {type === 'card' && (
            <div className="bg-slate-100/90 rounded-xl p-5 border border-slate-200/60 h-32 flex flex-col justify-between">
              <div className="h-4 bg-slate-200 rounded w-1/3" />
              <div className="h-8 bg-slate-200 rounded w-1/2" />
              <div className="h-3 bg-slate-200 rounded w-2/3" />
            </div>
          )}
          {type === 'chart' && (
            <div className="bg-slate-100/90 rounded-xl p-6 border border-slate-200/60 h-80 flex flex-col justify-between">
              <div className="flex justify-between items-center">
                <div className="h-5 bg-slate-200 rounded w-1/4" />
                <div className="h-8 bg-slate-200 rounded w-32" />
              </div>
              <div className="h-52 bg-slate-200/70 rounded-lg flex items-end gap-2 p-4">
                <div className="h-1/3 bg-slate-300 rounded w-full" />
                <div className="h-1/2 bg-slate-300 rounded w-full" />
                <div className="h-3/4 bg-slate-300 rounded w-full" />
                <div className="h-2/3 bg-slate-300 rounded w-full" />
                <div className="h-full bg-slate-300 rounded w-full" />
              </div>
            </div>
          )}
          {type === 'table' && (
            <div className="bg-white rounded-xl border border-slate-200/70 overflow-hidden">
              <div className="h-12 bg-slate-100 border-b border-slate-200" />
              {Array.from({ length: 4 }).map((_, r) => (
                <div key={r} className="h-14 border-b border-slate-100 flex items-center px-4 gap-4">
                  <div className="h-4 bg-slate-200 rounded w-1/4" />
                  <div className="h-4 bg-slate-200 rounded w-1/4" />
                  <div className="h-4 bg-slate-200 rounded w-1/4" />
                  <div className="h-4 bg-slate-200 rounded w-1/4" />
                </div>
              ))}
            </div>
          )}
          {type === 'text' && (
            <div className="space-y-2">
              <div className="h-4 bg-slate-200 rounded w-full" />
              <div className="h-4 bg-slate-200 rounded w-5/6" />
              <div className="h-4 bg-slate-200 rounded w-3/4" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
