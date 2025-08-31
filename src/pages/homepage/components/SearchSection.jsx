import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchIntegration from '../../../components/ui/SearchIntegration';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SearchSection = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    destination: '',
    duration: '',
    priceRange: '',
    difficulty: ''
  });

  const quickFilters = [
    { label: 'Kenya Safari', icon: 'MapPin', filters: { destination: 'kenya' } },
    { label: 'Tanzania Tours', icon: 'Mountain', filters: { destination: 'tanzania' } },
    { label: 'Budget Friendly', icon: 'DollarSign', filters: { priceRange: '0-1000' } },
    { label: 'Luxury Experience', icon: 'Crown', filters: { priceRange: '5000+' } },
    { label: 'Weekend Trips', icon: 'Calendar', filters: { duration: '1-3' } },
    { label: 'Extended Tours', icon: 'Clock', filters: { duration: '8-14' } }
  ];

  const handleSearch = (query) => {
    setSearchQuery(query);
    // Navigate to tour listings with search parameters
    const searchParams = new URLSearchParams();
    if (query) searchParams?.set('search', query);
    Object.entries(filters)?.forEach(([key, value]) => {
      if (value) searchParams?.set(key, value);
    });
    navigate(`/tour-package-listings?${searchParams?.toString()}`);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleQuickFilter = (quickFilter) => {
    const newFilters = { ...filters, ...quickFilter?.filters };
    setFilters(newFilters);
    handleFilterChange(newFilters);
  };

  const handleAdvancedSearch = () => {
    navigate('/tour-package-listings', { 
      state: { 
        searchQuery, 
        filters,
        showAdvancedFilters: true 
      } 
    });
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-4">
            Find Your Perfect Safari
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Search through hundreds of safari packages and find the adventure that matches your dreams
          </p>
        </div>

        {/* Main Search */}
        <div className="max-w-4xl mx-auto mb-12">
          <SearchIntegration
            placeholder="Search destinations, tours, or experiences..."
            onSearch={handleSearch}
            onFilterChange={handleFilterChange}
            showFilters={true}
            className="mb-6"
          />
          
          <div className="flex justify-center">
            <Button 
              variant="outline" 
              onClick={handleAdvancedSearch}
              iconName="SlidersHorizontal" 
              iconPosition="left"
            >
              Advanced Search
            </Button>
          </div>
        </div>

        {/* Quick Filters */}
        <div className="mb-12">
          <h3 className="text-xl font-heading font-semibold text-foreground mb-6 text-center">
            Popular Searches
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {quickFilters?.map((filter, index) => (
              <button
                key={index}
                onClick={() => handleQuickFilter(filter)}
                className="flex flex-col items-center p-4 bg-card border border-border rounded-xl hover:border-primary hover:shadow-organic-sm transition-organic group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-organic">
                  <Icon 
                    name={filter?.icon} 
                    size={20} 
                    className="text-primary" 
                  />
                </div>
                <span className="text-sm font-medium text-foreground text-center group-hover:text-primary transition-organic">
                  {filter?.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Search Statistics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-heading font-bold text-primary mb-2">
              150+
            </div>
            <p className="text-sm text-muted-foreground">Tour Packages</p>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-heading font-bold text-primary mb-2">
              25+
            </div>
            <p className="text-sm text-muted-foreground">Destinations</p>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-heading font-bold text-primary mb-2">
              50+
            </div>
            <p className="text-sm text-muted-foreground">Expert Guides</p>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-heading font-bold text-primary mb-2">
              4.9★
            </div>
            <p className="text-sm text-muted-foreground">Average Rating</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchSection;