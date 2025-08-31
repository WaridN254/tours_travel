import React from 'react';
import PackageCard from './PackageCard';

const PackageGrid = ({ packages, onView3D, viewMode = 'grid' }) => {
  if (packages?.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
          <svg className="w-12 h-12 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.291-1.007-5.691-2.709M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </div>
        <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
          No packages found
        </h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Try adjusting your filters or search criteria to find more safari packages that match your preferences.
        </p>
      </div>
    );
  }

  if (viewMode === 'list') {
    return (
      <div className="space-y-4">
        {packages?.map((pkg) => (
          <div key={pkg?.id} className="w-full">
            <PackageCard package={pkg} onView3D={onView3D} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {packages?.map((pkg) => (
        <PackageCard key={pkg?.id} package={pkg} onView3D={onView3D} />
      ))}
    </div>
  );
};

export default PackageGrid;