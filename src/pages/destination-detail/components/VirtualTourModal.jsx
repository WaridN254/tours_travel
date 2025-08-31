import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VirtualTourModal = ({ isOpen, onClose, destination }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [tourProgress, setTourProgress] = useState(0);
  const [currentScene, setCurrentScene] = useState(0);
  const modalRef = useRef(null);

  const tourScenes = [
    {
      id: 1,
      name: "Main Entrance",
      description: "Welcome to the breathtaking entrance of Serengeti National Park",
      duration: 30
    },
    {
      id: 2,
      name: "Wildlife Viewing Area",
      description: "Experience the incredible wildlife in their natural habitat",
      duration: 45
    },
    {
      id: 3,
      name: "Sunset Point",
      description: "Watch the magnificent African sunset over the savanna",
      duration: 35
    },
    {
      id: 4,
      name: "Accommodation Area",
      description: "Explore your luxury safari lodge accommodation",
      duration: 25
    }
  ];

  useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
      // Simulate 3D tour loading
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e?.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const handleSceneChange = (sceneIndex) => {
    setCurrentScene(sceneIndex);
    setTourProgress(0);
  };

  const handleNextScene = () => {
    if (currentScene < tourScenes?.length - 1) {
      setCurrentScene(currentScene + 1);
      setTourProgress(0);
    }
  };

  const handlePrevScene = () => {
    if (currentScene > 0) {
      setCurrentScene(currentScene - 1);
      setTourProgress(0);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm">
      <div ref={modalRef} className="h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-black/50 backdrop-blur-md">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Camera" size={20} color="white" />
            </div>
            <div>
              <h2 className="text-lg font-heading font-semibold text-white">
                360° Virtual Tour
              </h2>
              <p className="text-sm text-white/70">
                {destination?.name || 'Serengeti National Park'}
              </p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-white hover:bg-white/10 h-10 w-10"
          >
            <Icon name="X" size={24} />
          </Button>
        </div>

        {/* Main Tour Area */}
        <div className="flex-1 relative">
          {isLoading ? (
            <div className="absolute inset-0 flex items-center justify-center bg-black">
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-white text-lg font-medium">Loading 3D Experience...</p>
                <p className="text-white/70 text-sm mt-2">Preparing immersive virtual tour</p>
              </div>
            </div>
          ) : (
            <>
              {/* 3D Tour Viewport */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-900/20 to-orange-800/20">
                {/* Simulated 3D Tour Content */}
                <div className="w-full h-full relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  
                  {/* Tour Scene Indicator */}
                  <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md rounded-lg p-3">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="MapPin" size={16} className="text-primary" />
                      <span className="text-white font-medium text-sm">
                        {tourScenes?.[currentScene]?.name}
                      </span>
                    </div>
                    <p className="text-white/70 text-xs">
                      {tourScenes?.[currentScene]?.description}
                    </p>
                  </div>

                  {/* Navigation Controls */}
                  <div className="absolute inset-y-0 left-4 flex items-center">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handlePrevScene}
                      disabled={currentScene === 0}
                      className="bg-black/50 backdrop-blur-md text-white hover:bg-black/70 disabled:opacity-30 h-12 w-12"
                    >
                      <Icon name="ChevronLeft" size={24} />
                    </Button>
                  </div>

                  <div className="absolute inset-y-0 right-4 flex items-center">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleNextScene}
                      disabled={currentScene === tourScenes?.length - 1}
                      className="bg-black/50 backdrop-blur-md text-white hover:bg-black/70 disabled:opacity-30 h-12 w-12"
                    >
                      <Icon name="ChevronRight" size={24} />
                    </Button>
                  </div>

                  {/* Center Content - Simulated 3D View */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="w-32 h-32 border-2 border-white/30 rounded-full flex items-center justify-center mb-4 mx-auto animate-pulse">
                        <Icon name="RotateCcw" size={48} className="animate-spin" />
                      </div>
                      <p className="text-lg font-medium">360° Interactive View</p>
                      <p className="text-sm text-white/70 mt-1">Drag to explore • Click hotspots for details</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tour Controls */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-black/50 backdrop-blur-md rounded-lg p-4 min-w-80">
                  {/* Scene Navigation */}
                  <div className="flex items-center justify-center space-x-2 mb-4">
                    {tourScenes?.map((scene, index) => (
                      <button
                        key={scene?.id}
                        onClick={() => handleSceneChange(index)}
                        className={`w-3 h-3 rounded-full transition-organic ${
                          index === currentScene ? 'bg-primary' : 'bg-white/30 hover:bg-white/50'
                        }`}
                        title={scene?.name}
                      />
                    ))}
                  </div>

                  {/* Controls */}
                  <div className="flex items-center justify-center space-x-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white hover:bg-white/10"
                    >
                      <Icon name="RotateCcw" size={16} className="mr-2" />
                      Reset View
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white hover:bg-white/10"
                    >
                      <Icon name="Maximize" size={16} className="mr-2" />
                      Fullscreen
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white hover:bg-white/10"
                    >
                      <Icon name="Share" size={16} className="mr-2" />
                      Share
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer Info */}
        <div className="p-4 bg-black/50 backdrop-blur-md border-t border-white/10">
          <div className="flex items-center justify-between text-sm text-white/70">
            <div className="flex items-center space-x-4">
              <span>Scene {currentScene + 1} of {tourScenes?.length}</span>
              <span>•</span>
              <span>Duration: {tourScenes?.[currentScene]?.duration}s</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Info" size={14} />
              <span>Use arrow keys or drag to navigate</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualTourModal;