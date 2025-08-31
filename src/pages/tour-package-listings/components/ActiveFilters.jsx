import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActiveFilters = ({ filters, onRemoveFilter, onClearAll }) => {
  const getActiveFilters = () => {
    const active = [];

    // Location filters
    if (filters?.locations && filters?.locations?.length > 0) {
      filters?.locations?.forEach(location => {
        active?.push({
          type: 'location',
          value: location,
          label: location?.charAt(0)?.toUpperCase() + location?.slice(1),
          displayLabel: `Location: ${location?.charAt(0)?.toUpperCase() + location?.slice(1)}`
        });
      });
    }

    // Package type filters
    if (filters?.packageTypes && filters?.packageTypes?.length > 0) {
      filters?.packageTypes?.forEach(type => {
        const typeLabels = {
          wildlife: 'Wildlife Safari',
          cultural: 'Cultural Tours',
          adventure: 'Adventure Tours',
          luxury: 'Luxury Safari',
          budget: 'Budget Safari',
          honeymoon: 'Honeymoon Packages'
        };
        
        active?.push({
          type: 'packageType',
          value: type,
          label: typeLabels?.[type] || type,
          displayLabel: typeLabels?.[type] || type
        });
      });
    }

    // Budget filter
    if (filters?.minBudget !== 500 || filters?.maxBudget !== 5000) {
      active?.push({
        type: 'budget',
        value: 'budget',
        label: `$${filters?.minBudget || 500} - $${filters?.maxBudget || 5000}`,
        displayLabel: `Budget: $${filters?.minBudget || 500} - $${filters?.maxBudget || 5000}`
      });
    }

    // Duration filter
    if (filters?.minDuration !== 1 || filters?.maxDuration !== 14) {
      active?.push({
        type: 'duration',
        value: 'duration',
        label: `${filters?.minDuration || 1} - ${filters?.maxDuration || 14} days`,
        displayLabel: `Duration: ${filters?.minDuration || 1} - ${filters?.maxDuration || 14} days`
      });
    }

    return active;
  };

  const activeFilters = getActiveFilters();

  if (activeFilters?.length === 0) {
    return null;
  }

  const handleRemoveFilter = (filter) => {
    if (filter?.type === 'location') {
      const newLocations = filters?.locations?.filter(loc => loc !== filter?.value);
      onRemoveFilter({ ...filters, locations: newLocations });
    } else if (filter?.type === 'packageType') {
      const newTypes = filters?.packageTypes?.filter(type => type !== filter?.value);
      onRemoveFilter({ ...filters, packageTypes: newTypes });
    } else if (filter?.type === 'budget') {
      onRemoveFilter({ ...filters, minBudget: 500, maxBudget: 5000 });
    } else if (filter?.type === 'duration') {
      onRemoveFilter({ ...filters, minDuration: 1, maxDuration: 14 });
    }
  };

  return (
    <div className="bg-muted/50 border-b border-border px-4 py-3">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-foreground">
          Active Filters ({activeFilters?.length})
        </h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          iconName="X"
          iconPosition="left"
          className="text-xs"
        >
          Clear All
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {activeFilters?.map((filter, index) => (
          <div
            key={`${filter?.type}-${filter?.value}-${index}`}
            className="inline-flex items-center space-x-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm border border-primary/20"
          >
            <span className="truncate max-w-32">
              {filter?.displayLabel}
            </span>
            <button
              onClick={() => handleRemoveFilter(filter)}
              className="hover:bg-primary/20 rounded-full p-0.5 transition-organic flex-shrink-0"
              aria-label={`Remove ${filter?.displayLabel} filter`}
            >
              <Icon name="X" size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActiveFilters;