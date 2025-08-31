import React, { useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ThreeDPreviewModal = ({ isOpen, onClose, package: pkg }) => {
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    if (!isOpen || !canvasRef?.current) return;

    // Mock 3D scene initialization
    const canvas = canvasRef?.current;
    const ctx = canvas?.getContext('2d');
    
    // Set canvas size
    canvas.width = canvas?.offsetWidth;
    canvas.height = canvas?.offsetHeight;

    // Mock 3D rendering animation
    let animationId;
    let rotation = 0;

    const animate = () => {
      ctx?.clearRect(0, 0, canvas?.width, canvas?.height);
      
      // Create gradient background
      const gradient = ctx?.createLinearGradient(0, 0, canvas?.width, canvas?.height);
      gradient?.addColorStop(0, '#D4A574');
      gradient?.addColorStop(1, '#8B4513');
      ctx.fillStyle = gradient;
      ctx?.fillRect(0, 0, canvas?.width, canvas?.height);
      
      // Draw rotating "3D" elements
      const centerX = canvas?.width / 2;
      const centerY = canvas?.height / 2;
      
      ctx?.save();
      ctx?.translate(centerX, centerY);
      ctx?.rotate(rotation);
      
      // Draw mock 3D terrain
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx?.fillRect(-50, -50, 100, 100);
      
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx?.fillRect(-30, -30, 60, 60);
      
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx?.fillRect(-10, -10, 20, 20);
      
      ctx?.restore();
      
      // Add text overlay
      ctx.fillStyle = 'white';
      ctx.font = '24px Inter';
      ctx.textAlign = 'center';
      ctx?.fillText('3D Preview Loading...', centerX, centerY + 80);
      
      rotation += 0.02;
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-organic-lg">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div>
            <h2 className="text-xl font-heading font-semibold text-foreground">
              3D Preview: {pkg?.title}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Explore this destination in 3D
            </p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* 3D Canvas */}
        <div className="relative h-96 bg-gradient-to-br from-primary/20 to-secondary/20">
          <canvas
            ref={canvasRef}
            className="w-full h-full"
            style={{ display: 'block' }}
          />
          
          {/* Controls Overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-black/70 backdrop-blur-sm rounded-lg p-3">
              <div className="flex items-center justify-between text-white text-sm">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="Mouse" size={16} />
                    <span>Drag to rotate</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="MousePointer" size={16} />
                    <span>Scroll to zoom</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="secondary" size="sm">
                    <Icon name="RotateCcw" size={14} className="mr-1" />
                    Reset View
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Package Info */}
        <div className="p-4 border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <h3 className="font-medium text-foreground">Location</h3>
              <p className="text-sm text-muted-foreground flex items-center">
                <Icon name="MapPin" size={14} className="mr-1" />
                {pkg?.location}
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-medium text-foreground">Duration</h3>
              <p className="text-sm text-muted-foreground flex items-center">
                <Icon name="Calendar" size={14} className="mr-1" />
                {pkg?.duration} days
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-medium text-foreground">Price</h3>
              <p className="text-sm text-muted-foreground flex items-center">
                <Icon name="DollarSign" size={14} className="mr-1" />
                ${pkg?.price?.toLocaleString()} per person
              </p>
            </div>
          </div>
          
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Experience this destination in immersive 3D before you book
            </p>
            <div className="flex space-x-2">
              <Button variant="outline" onClick={onClose}>
                Close Preview
              </Button>
              <Button variant="default">
                Book This Tour
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThreeDPreviewModal;