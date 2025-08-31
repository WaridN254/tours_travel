import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PackageCard = ({ package: pkg, onView3D }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleView3D = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    onView3D(pkg);
  };

  const handleCardClick = () => {
    setIsExpanded(!isExpanded);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars?.push(
        <Icon key={i} name="Star" size={14} className="text-warning fill-current" />
      );
    }

    if (hasHalfStar) {
      stars?.push(
        <Icon key="half" name="StarHalf" size={14} className="text-warning fill-current" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars?.push(
        <Icon key={`empty-${i}`} name="Star" size={14} className="text-muted-foreground" />
      );
    }

    return stars;
  };

  return (
    <div className="group bg-card border border-border rounded-xl overflow-hidden shadow-organic-sm hover:shadow-organic transition-organic hover-lift">
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={pkg?.image}
          alt={pkg?.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-organic duration-500"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {pkg?.isPopular && (
            <span className="px-2 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
              Popular
            </span>
          )}
          {pkg?.discount && (
            <span className="px-2 py-1 bg-destructive text-destructive-foreground text-xs font-medium rounded-full">
              {pkg?.discount}% OFF
            </span>
          )}
        </div>

        {/* Duration Badge */}
        <div className="absolute top-3 right-3">
          <span className="px-2 py-1 bg-black/70 text-white text-xs font-medium rounded-full backdrop-blur-sm">
            {pkg?.duration} days
          </span>
        </div>

        {/* 3D Preview Button */}
        <div className="absolute bottom-3 right-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleView3D}
            iconName="Eye"
            iconPosition="left"
            className="bg-white/90 hover:bg-white text-foreground backdrop-blur-sm"
          >
            3D Preview
          </Button>
        </div>
      </div>
      {/* Content */}
      <div className="p-4">
        {/* Header */}
        <div className="space-y-2 mb-3">
          <div className="flex items-start justify-between">
            <h3 className="text-lg font-heading font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-organic">
              {pkg?.title}
            </h3>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="MapPin" size={14} />
            <span>{pkg?.location}</span>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center space-x-2 mb-3">
          <div className="flex items-center space-x-1">
            {renderStars(pkg?.rating)}
          </div>
          <span className="text-sm font-medium text-foreground">
            {pkg?.rating}
          </span>
          <span className="text-sm text-muted-foreground">
            ({pkg?.reviewCount} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mb-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              {pkg?.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  ${pkg?.originalPrice?.toLocaleString()}
                </span>
              )}
              <span className="text-xl font-bold text-primary">
                ${pkg?.price?.toLocaleString()}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              per person
            </p>
          </div>
          
          <div className="text-right">
            <p className="text-sm font-medium text-foreground">
              Group Size
            </p>
            <p className="text-xs text-muted-foreground">
              {pkg?.minGroupSize}-{pkg?.maxGroupSize} people
            </p>
          </div>
        </div>

        {/* Quick Info */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Calendar" size={14} />
            <span>{pkg?.duration} days</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Users" size={14} />
            <span>Max {pkg?.maxGroupSize}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Car" size={14} />
            <span>Transport included</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Utensils" size={14} />
            <span>Meals included</span>
          </div>
        </div>

        {/* Expandable Content */}
        {isExpanded && (
          <div className="space-y-4 pt-4 border-t border-border">
            {/* Description */}
            <div>
              <h4 className="text-sm font-medium text-foreground mb-2">
                Description
              </h4>
              <p className="text-sm text-muted-foreground">
                {pkg?.description}
              </p>
            </div>

            {/* Highlights */}
            <div>
              <h4 className="text-sm font-medium text-foreground mb-2">
                Highlights
              </h4>
              <ul className="space-y-1">
                {pkg?.highlights?.map((highlight, index) => (
                  <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                    <Icon name="Check" size={14} className="text-success mt-0.5 flex-shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pickup Points */}
            <div>
              <h4 className="text-sm font-medium text-foreground mb-2">
                Pickup Points
              </h4>
              <div className="flex flex-wrap gap-2">
                {pkg?.pickupPoints?.map((point, index) => (
                  <span key={index} className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full">
                    {point}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center space-x-2 mt-4">
          <Link to="/destination-detail" className="flex-1">
            <Button variant="outline" fullWidth>
              View Details
            </Button>
          </Link>
          <Link to="/booking-flow" className="flex-1">
            <Button variant="default" fullWidth>
              Book Now
            </Button>
          </Link>
        </div>

        {/* Expand/Collapse Button */}
        <div className="mt-3 text-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCardClick}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
          >
            {isExpanded ? "Show Less" : "Show More"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PackageCard;