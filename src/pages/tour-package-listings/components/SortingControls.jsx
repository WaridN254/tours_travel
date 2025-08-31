import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SortingControls = ({ sortBy, sortOrder, onSortChange, viewMode, onViewModeChange }) => {
  const sortOptions = [
    { value: 'popularity', label: 'Most Popular', icon: 'TrendingUp' },
    { value: 'price_low', label: 'Price: Low to High', icon: 'ArrowUp' },
    { value: 'price_high', label: 'Price: High to Low', icon: 'ArrowDown' },
    { value: 'rating', label: 'Highest Rated', icon: 'Star' },
    { value: 'duration_short', label: 'Duration: Short to Long', icon: 'Clock' },
    { value: 'duration_long', label: 'Duration: Long to Short', icon: 'Clock' },
    { value: 'newest', label: 'Newest First', icon: 'Calendar' }
  ];

  const handleSortChange = (value) => {
    onSortChange(value);
  };

  const getCurrentSortLabel = () => {
    const option = sortOptions?.find(opt => opt?.value === sortBy);
    return option ? option?.label : 'Sort by';
  };

  return (
    <div className="bg-card border-b border-border sticky top-16 z-30">
      <div className="px-4 py-3">
        {/* Mobile Sorting */}
        <div className="flex items-center justify-between md:hidden">
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => handleSortChange(e?.target?.value)}
              className="appearance-none bg-background border border-border rounded-lg px-3 py-2 pr-8 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {sortOptions?.map((option) => (
                <option key={option?.value} value={option?.value}>
                  {option?.label}
                </option>
              ))}
            </select>
            <Icon 
              name="ChevronDown" 
              size={16} 
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none" 
            />
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => onViewModeChange('grid')}
            >
              <Icon name="Grid3X3" size={16} />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => onViewModeChange('list')}
            >
              <Icon name="List" size={16} />
            </Button>
          </div>
        </div>

        {/* Desktop Sorting */}
        <div className="hidden md:flex items-center justify-between">
          <div className="flex items-center space-x-1">
            {sortOptions?.map((option) => (
              <Button
                key={option?.value}
                variant={sortBy === option?.value ? 'default' : 'ghost'}
                size="sm"
                onClick={() => handleSortChange(option?.value)}
                iconName={option?.icon}
                iconPosition="left"
                className="text-sm"
              >
                {option?.label}
              </Button>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground mr-2">View:</span>
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => onViewModeChange('grid')}
            >
              <Icon name="Grid3X3" size={16} />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => onViewModeChange('list')}
            >
              <Icon name="List" size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SortingControls;