import React from 'react';
import Image from '../../../components/AppImage';

const SafariBackground = () => {
  const backgroundImages = [
    {
      src: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      alt: 'African safari landscape with acacia trees',
      position: 'top-0 left-0',
      size: 'w-32 h-32',
      opacity: 'opacity-10'
    },
    {
      src: 'https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      alt: 'Elephant silhouette at sunset',
      position: 'top-20 right-0',
      size: 'w-24 h-24',
      opacity: 'opacity-5'
    },
    {
      src: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      alt: 'Lion in savanna grassland',
      position: 'bottom-0 left-10',
      size: 'w-28 h-28',
      opacity: 'opacity-8'
    }
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      {/* Safari Pattern */}
      <div className="absolute inset-0">
        <svg className="w-full h-full opacity-5" viewBox="0 0 100 100" fill="none">
          <defs>
            <pattern id="safari-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="1" fill="currentColor" className="text-primary" />
              <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="0.5" className="text-accent" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#safari-pattern)" />
        </svg>
      </div>
      {/* Background Images */}
      {backgroundImages?.map((image, index) => (
        <div 
          key={index}
          className={`absolute ${image?.position} ${image?.size} ${image?.opacity} rounded-full overflow-hidden`}
        >
          <Image
            src={image?.src}
            alt={image?.alt}
            className="w-full h-full object-cover"
          />
        </div>
      ))}
      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary/20 rounded-full animate-pulse" />
      <div className="absolute top-3/4 right-1/4 w-3 h-3 bg-accent/20 rounded-full animate-pulse delay-1000" />
      <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-success/20 rounded-full animate-pulse delay-2000" />
    </div>
  );
};

export default SafariBackground;