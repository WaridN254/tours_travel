import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const PackageComparison = ({ destination }) => {
  const [selectedPackages, setSelectedPackages] = useState([]);
  const [viewMode, setViewMode] = useState('grid'); // grid, comparison

  const packages = [
    {
      id: 1,
      name: "Essential Safari",
      duration: "3 Days / 2 Nights",
      price: 1299,
      originalPrice: 1499,
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400&h=300&fit=crop",
      rating: 4.6,
      reviewCount: 124,
      groupSize: "2-8 people",
      accommodation: "Standard Lodge",
      meals: "All meals included",
      transport: "4WD Safari Vehicle",
      highlights: [
        "Game drives twice daily",
        "Professional guide",
        "Park entrance fees",
        "Airport transfers"
      ],
      includes: [
        "Accommodation",
        "All meals",
        "Game drives",
        "Professional guide",
        "Park fees",
        "Transport"
      ],
      excludes: [
        "International flights",
        "Visa fees",
        "Personal expenses",
        "Tips"
      ],
      difficulty: "Easy",
      bestFor: "First-time visitors",
      availability: "Available"
    },
    {
      id: 2,
      name: "Premium Safari Experience",
      duration: "5 Days / 4 Nights",
      price: 2899,
      originalPrice: 3299,
      image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=300&fit=crop",
      rating: 4.8,
      reviewCount: 89,
      groupSize: "2-6 people",
      accommodation: "Luxury Lodge",
      meals: "Gourmet dining",
      transport: "Premium 4WD Vehicle",
      highlights: [
        "Extended game drives",
        "Night safari experience",
        "Cultural village visit",
        "Hot air balloon ride",
        "Spa treatments"
      ],
      includes: [
        "Luxury accommodation",
        "Gourmet meals",
        "Extended game drives",
        "Night safari",
        "Cultural experience",
        "Balloon safari",
        "Spa access"
      ],
      excludes: [
        "International flights",
        "Visa fees",
        "Personal expenses",
        "Alcoholic beverages"
      ],
      difficulty: "Moderate",
      bestFor: "Luxury seekers",
      availability: "Limited"
    },
    {
      id: 3,
      name: "Adventure Safari",
      duration: "7 Days / 6 Nights",
      price: 3599,
      originalPrice: 3999,
      image: "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?w=400&h=300&fit=crop",
      rating: 4.9,
      reviewCount: 156,
      groupSize: "4-12 people",
      accommodation: "Tented Camp",
      meals: "Bush dining experience",
      transport: "Open Safari Vehicle",
      highlights: [
        "Walking safaris",
        "Photography workshops",
        "Conservation activities",
        "Multi-park experience",
        "Camping under stars"
      ],
      includes: [
        "Tented accommodation",
        "All meals",
        "Walking safaris",
        "Photography guide",
        "Conservation activities",
        "Multi-park access",
        "Camping equipment"
      ],
      excludes: [
        "International flights",
        "Visa fees",
        "Personal gear",
        "Travel insurance"
      ],
      difficulty: "Challenging",
      bestFor: "Adventure enthusiasts",
      availability: "Available"
    }
  ];

  const handlePackageSelect = (packageId) => {
    setSelectedPackages(prev => {
      if (prev?.includes(packageId)) {
        return prev?.filter(id => id !== packageId);
      } else if (prev?.length < 3) {
        return [...prev, packageId];
      }
      return prev;
    });
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-success/10 text-success';
      case 'Moderate':
        return 'bg-warning/10 text-warning';
      case 'Challenging':
        return 'bg-error/10 text-error';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getAvailabilityColor = (availability) => {
    switch (availability) {
      case 'Available':
        return 'bg-success/10 text-success';
      case 'Limited':
        return 'bg-warning/10 text-warning';
      case 'Sold Out':
        return 'bg-error/10 text-error';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const renderPackageCard = (pkg) => (
    <div key={pkg?.id} className="bg-card rounded-lg border border-border overflow-hidden hover-lift">
      {/* Package Image */}
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={pkg?.image}
          alt={pkg?.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getAvailabilityColor(pkg?.availability)}`}>
            {pkg?.availability}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <button
            onClick={() => handlePackageSelect(pkg?.id)}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-organic ${
              selectedPackages?.includes(pkg?.id)
                ? 'bg-primary text-white' :'bg-white/90 text-foreground hover:bg-white'
            }`}
          >
            <Icon name={selectedPackages?.includes(pkg?.id) ? 'Check' : 'Plus'} size={16} />
          </button>
        </div>
        {pkg?.originalPrice > pkg?.price && (
          <div className="absolute bottom-4 left-4 bg-error text-white px-2 py-1 rounded text-xs font-medium">
            Save ${pkg?.originalPrice - pkg?.price}
          </div>
        )}
      </div>

      {/* Package Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-xl font-heading font-semibold text-foreground mb-1">
              {pkg?.name}
            </h3>
            <p className="text-muted-foreground text-sm">{pkg?.duration}</p>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-1 mb-1">
              <Icon name="Star" size={14} className="text-yellow-400" />
              <span className="text-sm font-medium text-foreground">{pkg?.rating}</span>
              <span className="text-xs text-muted-foreground">({pkg?.reviewCount})</span>
            </div>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-baseline space-x-2 mb-4">
          <span className="text-2xl font-bold text-foreground">${pkg?.price}</span>
          {pkg?.originalPrice > pkg?.price && (
            <span className="text-lg text-muted-foreground line-through">${pkg?.originalPrice}</span>
          )}
          <span className="text-sm text-muted-foreground">per person</span>
        </div>

        {/* Quick Info */}
        <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
          <div className="flex items-center space-x-2">
            <Icon name="Users" size={14} className="text-primary" />
            <span className="text-muted-foreground">{pkg?.groupSize}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Home" size={14} className="text-primary" />
            <span className="text-muted-foreground">{pkg?.accommodation}</span>
          </div>
        </div>

        {/* Difficulty & Best For */}
        <div className="flex items-center space-x-2 mb-4">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(pkg?.difficulty)}`}>
            {pkg?.difficulty}
          </span>
          <span className="text-xs text-muted-foreground">• {pkg?.bestFor}</span>
        </div>

        {/* Highlights */}
        <div className="mb-6">
          <h4 className="font-medium text-foreground mb-2">Highlights</h4>
          <ul className="space-y-1">
            {pkg?.highlights?.slice(0, 3)?.map((highlight, index) => (
              <li key={index} className="text-sm text-muted-foreground flex items-start">
                <Icon name="Check" size={12} className="text-success mr-2 mt-1 flex-shrink-0" />
                {highlight}
              </li>
            ))}
            {pkg?.highlights?.length > 3 && (
              <li className="text-sm text-primary">
                +{pkg?.highlights?.length - 3} more highlights
              </li>
            )}
          </ul>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Link to="/booking-flow" className="block">
            <Button fullWidth className="bg-primary hover:bg-primary/90">
              Book Now
            </Button>
          </Link>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" fullWidth>
              View Details
            </Button>
            <Button variant="ghost" size="sm" iconName="Heart" />
            <Button variant="ghost" size="sm" iconName="Share" />
          </div>
        </div>
      </div>
    </div>
  );

  const renderComparisonTable = () => {
    const selectedPackageData = packages?.filter(pkg => selectedPackages?.includes(pkg?.id));
    
    if (selectedPackageData?.length === 0) {
      return (
        <div className="text-center py-12">
          <Icon name="Package" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
            Select Packages to Compare
          </h3>
          <p className="text-muted-foreground">
            Choose up to 3 packages to see a detailed comparison
          </p>
        </div>
      );
    }

    return (
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-4 px-4 font-heading font-semibold text-foreground">
                Features
              </th>
              {selectedPackageData?.map(pkg => (
                <th key={pkg?.id} className="text-center py-4 px-4 min-w-64">
                  <div className="space-y-2">
                    <h3 className="font-heading font-semibold text-foreground">{pkg?.name}</h3>
                    <div className="text-2xl font-bold text-primary">${pkg?.price}</div>
                    <div className="text-sm text-muted-foreground">{pkg?.duration}</div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { label: 'Rating', key: 'rating', render: (pkg) => (
                <div className="flex items-center justify-center space-x-1">
                  <Icon name="Star" size={14} className="text-yellow-400" />
                  <span>{pkg?.rating}</span>
                </div>
              )},
              { label: 'Group Size', key: 'groupSize' },
              { label: 'Accommodation', key: 'accommodation' },
              { label: 'Meals', key: 'meals' },
              { label: 'Transport', key: 'transport' },
              { label: 'Difficulty', key: 'difficulty', render: (pkg) => (
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(pkg?.difficulty)}`}>
                  {pkg?.difficulty}
                </span>
              )},
              { label: 'Best For', key: 'bestFor' },
              { label: 'Availability', key: 'availability', render: (pkg) => (
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getAvailabilityColor(pkg?.availability)}`}>
                  {pkg?.availability}
                </span>
              )}
            ]?.map((feature, index) => (
              <tr key={index} className="border-b border-border">
                <td className="py-4 px-4 font-medium text-foreground">
                  {feature?.label}
                </td>
                {selectedPackageData?.map(pkg => (
                  <td key={pkg?.id} className="py-4 px-4 text-center text-muted-foreground">
                    {feature?.render ? feature?.render(pkg) : pkg?.[feature?.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="bg-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
              Available Packages
            </h2>
            <p className="text-lg text-muted-foreground">
              Choose the perfect safari experience for your adventure
            </p>
          </div>

          <div className="flex items-center space-x-4 mt-4 lg:mt-0">
            {selectedPackages?.length > 0 && (
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Package" size={16} />
                <span>{selectedPackages?.length} selected for comparison</span>
              </div>
            )}
            
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                iconName="Grid3X3"
              />
              <Button
                variant={viewMode === 'comparison' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('comparison')}
                iconName="BarChart3"
              />
            </div>
          </div>
        </div>

        {/* Content */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages?.map(renderPackageCard)}
          </div>
        ) : (
          <div className="bg-card rounded-lg border border-border p-6">
            {renderComparisonTable()}
          </div>
        )}

        {/* Comparison Actions */}
        {selectedPackages?.length > 0 && viewMode === 'grid' && (
          <div className="mt-8 text-center">
            <Button
              onClick={() => setViewMode('comparison')}
              size="lg"
              iconName="BarChart3"
              iconPosition="left"
            >
              Compare Selected Packages ({selectedPackages?.length})
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PackageComparison;