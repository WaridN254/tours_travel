import React from 'react';

const LoadingSkeletons = ({ count = 6, viewMode = 'grid' }) => {
  const skeletons = Array.from({ length: count }, (_, index) => (
    <div key={index} className="bg-card border border-border rounded-xl overflow-hidden shadow-organic-sm animate-pulse">
      {/* Image Skeleton */}
      <div className="h-48 bg-muted" />
      
      {/* Content Skeleton */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <div className="space-y-2">
          <div className="h-5 bg-muted rounded w-3/4" />
          <div className="h-4 bg-muted rounded w-1/2" />
        </div>
        
        {/* Rating */}
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            {[...Array(5)]?.map((_, i) => (
              <div key={i} className="w-3 h-3 bg-muted rounded" />
            ))}
          </div>
          <div className="h-4 bg-muted rounded w-16" />
        </div>
        
        {/* Price */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="h-6 bg-muted rounded w-24" />
            <div className="h-3 bg-muted rounded w-16" />
          </div>
          <div className="space-y-1">
            <div className="h-4 bg-muted rounded w-20" />
            <div className="h-3 bg-muted rounded w-16" />
          </div>
        </div>
        
        {/* Quick Info */}
        <div className="grid grid-cols-2 gap-3">
          {[...Array(4)]?.map((_, i) => (
            <div key={i} className="h-4 bg-muted rounded" />
          ))}
        </div>
        
        {/* Buttons */}
        <div className="flex space-x-2 pt-2">
          <div className="flex-1 h-9 bg-muted rounded-lg" />
          <div className="flex-1 h-9 bg-muted rounded-lg" />
        </div>
      </div>
    </div>
  ));

  if (viewMode === 'list') {
    return (
      <div className="space-y-4">
        {skeletons}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {skeletons}
    </div>
  );
};

export default LoadingSkeletons;