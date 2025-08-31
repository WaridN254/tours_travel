import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ 
  filters, 
  onFilterChange, 
  onClearFilters, 
  isVisible, 
  onClose,
  packageCount = 0 
}) => {
  const [budgetRange, setBudgetRange] = useState([filters?.minBudget || 500, filters?.maxBudget || 5000]);
  const [durationRange, setDurationRange] = useState([filters?.minDuration || 1, filters?.maxDuration || 14]);

  const locations = [
    { id: 'uganda', label: 'Uganda', count: 24 },
    { id: 'kenya', label: 'Kenya', count: 32 },
    { id: 'tanzania', label: 'Tanzania', count: 28 },
    { id: 'rwanda', label: 'Rwanda', count: 16 }
  ];

  const packageTypes = [
    { id: 'wildlife', label: 'Wildlife Safari', count: 45 },
    { id: 'cultural', label: 'Cultural Tours', count: 23 },
    { id: 'adventure', label: 'Adventure Tours', count: 31 },
    { id: 'luxury', label: 'Luxury Safari', count: 18 },
    { id: 'budget', label: 'Budget Safari', count: 27 },
    { id: 'honeymoon', label: 'Honeymoon Packages', count: 15 }
  ];

  const handleLocationChange = (locationId, checked) => {
    const newLocations = checked 
      ? [...(filters?.locations || []), locationId]
      : (filters?.locations || [])?.filter(id => id !== locationId);
    
    onFilterChange({ ...filters, locations: newLocations });
  };

  const handlePackageTypeChange = (typeId, checked) => {
    const newTypes = checked 
      ? [...(filters?.packageTypes || []), typeId]
      : (filters?.packageTypes || [])?.filter(id => id !== typeId);
    
    onFilterChange({ ...filters, packageTypes: newTypes });
  };

  const handleBudgetChange = (index, value) => {
    const newRange = [...budgetRange];
    newRange[index] = parseInt(value);
    setBudgetRange(newRange);
    
    onFilterChange({ 
      ...filters, 
      minBudget: newRange?.[0], 
      maxBudget: newRange?.[1] 
    });
  };

  const handleDurationChange = (index, value) => {
    const newRange = [...durationRange];
    newRange[index] = parseInt(value);
    setDurationRange(newRange);
    
    onFilterChange({ 
      ...filters, 
      minDuration: newRange?.[0], 
      maxDuration: newRange?.[1] 
    });
  };

  const hasActiveFilters = () => {
    return (filters?.locations && filters?.locations?.length > 0) ||
           (filters?.packageTypes && filters?.packageTypes?.length > 0) ||
           filters?.minBudget !== 500 ||
           filters?.maxBudget !== 5000 ||
           filters?.minDuration !== 1 ||
           filters?.maxDuration !== 14;
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isVisible && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      {/* Filter Sidebar */}
      <div className={`
        fixed lg:sticky top-0 left-0 h-full lg:h-auto w-80 lg:w-full
        bg-card border-r lg:border-r-0 lg:border border-border
        transform transition-transform duration-300 z-50 lg:z-auto
        lg:transform-none lg:transition-none
        ${isVisible ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-full overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border lg:hidden">
            <h2 className="text-lg font-heading font-semibold text-foreground">
              Filters
            </h2>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <Icon name="X" size={20} />
            </Button>
          </div>

          <div className="p-4 lg:p-6 space-y-6">
            {/* Results Count */}
            <div className="text-center lg:text-left">
              <p className="text-sm text-muted-foreground">
                {packageCount} packages found
              </p>
            </div>

            {/* Clear Filters */}
            {hasActiveFilters() && (
              <Button 
                variant="outline" 
                size="sm" 
                fullWidth
                onClick={onClearFilters}
                iconName="RotateCcw"
                iconPosition="left"
              >
                Clear All Filters
              </Button>
            )}

            {/* Location Filter */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-foreground">
                Destinations
              </h3>
              <div className="space-y-2">
                {locations?.map((location) => (
                  <div key={location?.id} className="flex items-center justify-between">
                    <Checkbox
                      label={location?.label}
                      checked={filters?.locations?.includes(location?.id) || false}
                      onChange={(e) => handleLocationChange(location?.id, e?.target?.checked)}
                    />
                    <span className="text-xs text-muted-foreground">
                      ({location?.count})
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Budget Range */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-foreground">
                Budget Range (USD)
              </h3>
              <div className="space-y-4">
                <div className="px-2">
                  <input
                    type="range"
                    min="500"
                    max="5000"
                    step="100"
                    value={budgetRange?.[0]}
                    onChange={(e) => handleBudgetChange(0, e?.target?.value)}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                  />
                  <input
                    type="range"
                    min="500"
                    max="5000"
                    step="100"
                    value={budgetRange?.[1]}
                    onChange={(e) => handleBudgetChange(1, e?.target?.value)}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer -mt-2"
                  />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    ${budgetRange?.[0]?.toLocaleString()}
                  </span>
                  <span className="text-muted-foreground">
                    ${budgetRange?.[1]?.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Duration Range */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-foreground">
                Duration (Days)
              </h3>
              <div className="space-y-4">
                <div className="px-2">
                  <input
                    type="range"
                    min="1"
                    max="14"
                    step="1"
                    value={durationRange?.[0]}
                    onChange={(e) => handleDurationChange(0, e?.target?.value)}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                  />
                  <input
                    type="range"
                    min="1"
                    max="14"
                    step="1"
                    value={durationRange?.[1]}
                    onChange={(e) => handleDurationChange(1, e?.target?.value)}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer -mt-2"
                  />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    {durationRange?.[0]} day{durationRange?.[0] !== 1 ? 's' : ''}
                  </span>
                  <span className="text-muted-foreground">
                    {durationRange?.[1]} day{durationRange?.[1] !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>
            </div>

            {/* Package Types */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-foreground">
                Package Types
              </h3>
              <div className="space-y-2">
                {packageTypes?.map((type) => (
                  <div key={type?.id} className="flex items-center justify-between">
                    <Checkbox
                      label={type?.label}
                      checked={filters?.packageTypes?.includes(type?.id) || false}
                      onChange={(e) => handlePackageTypeChange(type?.id, e?.target?.checked)}
                    />
                    <span className="text-xs text-muted-foreground">
                      ({type?.count})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterSidebar;