import React, { useState, useRef, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const SearchIntegration = ({ 
  placeholder = "Search destinations, tours, or experiences...",
  onSearch,
  onFilterChange,
  showFilters = true,
  className = ""
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    destination: '',
    duration: '',
    priceRange: '',
    difficulty: ''
  });
  
  const searchRef = useRef(null);
  const resultsRef = useRef(null);

  // Mock search results for demonstration
  const mockResults = [
    { id: 1, title: 'Serengeti National Park', type: 'destination', description: 'Wildlife safari experience' },
    { id: 2, title: '5-Day Masai Mara Safari', type: 'tour', description: 'Complete safari package' },
    { id: 3, title: 'Kilimanjaro Climbing', type: 'experience', description: 'Mountain climbing adventure' },
    { id: 4, title: 'Ngorongoro Crater Tour', type: 'tour', description: 'Day trip to the crater' },
  ];

  const filterOptions = {
    destination: [
      { value: 'kenya', label: 'Kenya' },
      { value: 'tanzania', label: 'Tanzania' },
      { value: 'uganda', label: 'Uganda' },
      { value: 'rwanda', label: 'Rwanda' }
    ],
    duration: [
      { value: '1-3', label: '1-3 days' },
      { value: '4-7', label: '4-7 days' },
      { value: '8-14', label: '8-14 days' },
      { value: '15+', label: '15+ days' }
    ],
    priceRange: [
      { value: '0-1000', label: 'Under $1,000' },
      { value: '1000-3000', label: '$1,000 - $3,000' },
      { value: '3000-5000', label: '$3,000 - $5,000' },
      { value: '5000+', label: '$5,000+' }
    ],
    difficulty: [
      { value: 'easy', label: 'Easy' },
      { value: 'moderate', label: 'Moderate' },
      { value: 'challenging', label: 'Challenging' },
      { value: 'extreme', label: 'Extreme' }
    ]
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef?.current && !searchRef?.current?.contains(event?.target)) {
        setShowResults(false);
        setIsExpanded(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchChange = (e) => {
    const value = e?.target?.value;
    setSearchQuery(value);
    setShowResults(value?.length > 0);
    
    if (onSearch) {
      onSearch(value);
    }
  };

  const handleFilterChange = (filterType, value) => {
    const newFilters = { ...activeFilters, [filterType]: value };
    setActiveFilters(newFilters);
    
    if (onFilterChange) {
      onFilterChange(newFilters);
    }
  };

  const clearFilters = () => {
    setActiveFilters({
      destination: '',
      duration: '',
      priceRange: '',
      difficulty: ''
    });
    
    if (onFilterChange) {
      onFilterChange({
        destination: '',
        duration: '',
        priceRange: '',
        difficulty: ''
      });
    }
  };

  const handleResultClick = (result) => {
    setSearchQuery(result?.title);
    setShowResults(false);
    setIsExpanded(false);
    
    if (onSearch) {
      onSearch(result?.title);
    }
  };

  const filteredResults = mockResults?.filter(result =>
    result?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    result?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  const hasActiveFilters = Object.values(activeFilters)?.some(filter => filter !== '');

  return (
    <div ref={searchRef} className={`relative ${className}`}>
      {/* Search Input */}
      <div className="relative">
        <div className="relative">
          <Icon 
            name="Search" 
            size={20} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
          />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            onFocus={() => setIsExpanded(true)}
            placeholder={placeholder}
            className="w-full pl-10 pr-12 py-3 bg-background border border-border rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-organic"
          />
          {showFilters && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsExpanded(!isExpanded)}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8"
            >
              <Icon name="SlidersHorizontal" size={16} />
            </Button>
          )}
        </div>

        {/* Search Results Dropdown */}
        {showResults && filteredResults?.length > 0 && (
          <div 
            ref={resultsRef}
            className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-xl shadow-organic-lg z-50 max-h-80 overflow-y-auto"
          >
            <div className="p-2">
              {filteredResults?.map((result) => (
                <button
                  key={result?.id}
                  onClick={() => handleResultClick(result)}
                  className="w-full flex items-start space-x-3 p-3 rounded-lg hover:bg-muted transition-organic text-left"
                >
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon 
                      name={result?.type === 'destination' ? 'MapPin' : result?.type === 'tour' ? 'Camera' : 'Mountain'} 
                      size={16} 
                      className="text-primary" 
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {result?.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {result?.description}
                    </p>
                    <span className="inline-block mt-1 px-2 py-0.5 bg-muted rounded-full text-xs text-muted-foreground capitalize">
                      {result?.type}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      {/* Filters Panel */}
      {showFilters && isExpanded && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-xl shadow-organic-lg z-40 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-heading font-semibold text-foreground">
              Filter Results
            </h3>
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                Clear All
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(filterOptions)?.map(([filterType, options]) => (
              <div key={filterType}>
                <label className="block text-sm font-medium text-foreground mb-2 capitalize">
                  {filterType?.replace(/([A-Z])/g, ' $1')?.trim()}
                </label>
                <select
                  value={activeFilters?.[filterType]}
                  onChange={(e) => handleFilterChange(filterType, e?.target?.value)}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-organic"
                >
                  <option value="">All {filterType}s</option>
                  {options?.map((option) => (
                    <option key={option?.value} value={option?.value}>
                      {option?.label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          {/* Active Filters Display */}
          {hasActiveFilters && (
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-sm font-medium text-foreground mb-2">Active Filters:</p>
              <div className="flex flex-wrap gap-2">
                {Object.entries(activeFilters)?.map(([filterType, value]) => {
                  if (!value) return null;
                  
                  const option = filterOptions?.[filterType]?.find(opt => opt?.value === value);
                  return (
                    <span
                      key={`${filterType}-${value}`}
                      className="inline-flex items-center space-x-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                    >
                      <span>{option?.label}</span>
                      <button
                        onClick={() => handleFilterChange(filterType, '')}
                        className="hover:bg-primary/20 rounded-full p-0.5 transition-organic"
                      >
                        <Icon name="X" size={12} />
                      </button>
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchIntegration;