import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DestinationHero = ({ destination, onLaunchTour }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const heroImages = [
    "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&h=600&fit=crop",
    "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=1200&h=600&fit=crop",
    "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?w=1200&h=600&fit=crop",
    "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=1200&h=600&fit=crop"
  ];

  const handlePrevImage = () => {
    setCurrentImageIndex(prev => 
      prev === 0 ? heroImages?.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex(prev => 
      prev === heroImages?.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="relative h-[70vh] min-h-[500px] overflow-hidden bg-black">
      {/* Background Image Carousel */}
      <div className="absolute inset-0">
        <Image
          src={heroImages?.[currentImageIndex]}
          alt={`${destination?.name} - View ${currentImageIndex + 1}`}
          className="w-full h-full object-cover transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
      </div>
      {/* Image Navigation */}
      <button
        onClick={handlePrevImage}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-organic z-10"
      >
        <Icon name="ChevronLeft" size={24} />
      </button>
      <button
        onClick={handleNextImage}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-organic z-10"
      >
        <Icon name="ChevronRight" size={24} />
      </button>
      {/* Image Indicators */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
        {heroImages?.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-2 h-2 rounded-full transition-organic ${
              index === currentImageIndex ? 'bg-white' : 'bg-white/40 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
      {/* Content Overlay */}
      <div className="absolute inset-0 flex items-end">
        <div className="w-full p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
              {/* Left Column - Destination Info */}
              <div className="text-white">
                <div className="flex items-center space-x-2 mb-3">
                  <Icon name="MapPin" size={20} className="text-primary" />
                  <span className="text-primary font-medium">{destination?.country}</span>
                </div>
                
                <h1 className="text-4xl lg:text-6xl font-heading font-bold mb-4">
                  {destination?.name}
                </h1>
                
                <p className="text-lg lg:text-xl text-white/90 mb-6 max-w-2xl">
                  {destination?.heroDescription}
                </p>

                {/* Quick Stats */}
                <div className="flex flex-wrap gap-6 mb-8">
                  <div className="flex items-center space-x-2">
                    <Icon name="Star" size={18} className="text-yellow-400" />
                    <span className="font-medium">{destination?.rating}</span>
                    <span className="text-white/70">({destination?.reviewCount} reviews)</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Icon name="Calendar" size={18} className="text-primary" />
                    <span className="text-white/90">{destination?.bestSeason}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Icon name="Users" size={18} className="text-primary" />
                    <span className="text-white/90">{destination?.groupSize}</span>
                  </div>
                </div>
              </div>

              {/* Right Column - CTA */}
              <div className="flex flex-col items-start lg:items-end space-y-4">
                <Button
                  onClick={onLaunchTour}
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg font-semibold shadow-organic-lg hover-lift"
                  iconName="Camera"
                  iconPosition="left"
                  iconSize={24}
                >
                  Launch 360° Virtual Tour
                </Button>
                
                <div className="flex space-x-3">
                  <Button
                    variant="outline"
                    className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
                    iconName="Share"
                    iconPosition="left"
                  >
                    Share
                  </Button>
                  
                  <Button
                    variant="outline"
                    className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
                    iconName="Heart"
                    iconPosition="left"
                  >
                    Save
                  </Button>
                </div>

                {/* Pricing Preview */}
                <div className="bg-black/50 backdrop-blur-md rounded-lg p-4 mt-4">
                  <p className="text-white/70 text-sm mb-1">Starting from</p>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-2xl font-bold text-white">${destination?.startingPrice}</span>
                    <span className="text-white/70">per person</span>
                  </div>
                  <p className="text-primary text-sm mt-1">{destination?.packageCount} packages available</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white/70 animate-bounce">
        <Icon name="ChevronDown" size={24} />
      </div>
    </div>
  );
};

export default DestinationHero;