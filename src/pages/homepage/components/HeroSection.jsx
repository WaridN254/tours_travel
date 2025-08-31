import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as THREE from 'three';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const HeroSection = () => {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const globeRef = useRef(null);
  const animationRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const destinations = [
    { name: 'Serengeti', position: [0.5, 0.3, 0.8], color: '#FF6B35' },
    { name: 'Masai Mara', position: [-0.3, 0.4, 0.9], color: '#D4A574' },
    { name: 'Ngorongoro', position: [0.2, -0.2, 0.95], color: '#4A7C59' },
    { name: 'Kilimanjaro', position: [0.1, 0.6, 0.8], color: '#E4A853' }
  ];

  useEffect(() => {
    if (!mountRef?.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer?.setSize(400, 400);
    renderer?.setClearColor(0x000000, 0);
    mountRef?.current?.appendChild(renderer?.domElement);

    // Globe creation
    const geometry = new THREE.SphereGeometry(1.5, 32, 32);
    const material = new THREE.MeshPhongMaterial({
      color: 0x2C5530,
      transparent: true,
      opacity: 0.8,
      wireframe: false
    });
    
    const globe = new THREE.Mesh(geometry, material);
    scene?.add(globe);

    // Add destination markers
    destinations?.forEach(dest => {
      const markerGeometry = new THREE.SphereGeometry(0.05, 8, 8);
      const markerMaterial = new THREE.MeshBasicMaterial({ color: dest.color });
      const marker = new THREE.Mesh(markerGeometry, markerMaterial);
      
      marker?.position?.set(
        dest?.position?.[0] * 1.5,
        dest?.position?.[1] * 1.5,
        dest?.position?.[2] * 1.5
      );
      
      globe?.add(marker);
    });

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene?.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight?.position?.set(5, 5, 5);
    scene?.add(directionalLight);

    camera.position.z = 4;

    // Store references
    sceneRef.current = scene;
    rendererRef.current = renderer;
    globeRef.current = globe;

    // Animation loop
    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);
      
      if (globeRef?.current) {
        globeRef.current.rotation.y += 0.005;
        globeRef.current.rotation.x += 0.002;
      }
      
      renderer?.render(scene, camera);
    };

    animate();
    setIsLoaded(true);

    // Cleanup
    return () => {
      if (animationRef?.current) {
        cancelAnimationFrame(animationRef?.current);
      }
      if (mountRef?.current && renderer?.domElement) {
        mountRef?.current?.removeChild(renderer?.domElement);
      }
      renderer?.dispose();
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/20 via-background to-secondary/10">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="African Safari Landscape"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-background/40" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                🦁 Authentic Safari Experiences
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-6 leading-tight">
                Discover Africa's
                <span className="text-primary block">Wild Beauty</span>
              </h1>
              <p className="text-lg sm:text-xl text-text-secondary mb-8 max-w-2xl mx-auto lg:mx-0">
                Embark on unforgettable safari adventures through East Africa's most spectacular wildlife destinations. Experience the Big Five in their natural habitat with expert guides.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Link to="/tour-package-listings">
                <Button size="lg" iconName="Camera" iconPosition="left" className="w-full sm:w-auto">
                  Explore Tours
                </Button>
              </Link>
              <Link to="/destination-detail">
                <Button variant="outline" size="lg" iconName="Play" iconPosition="left" className="w-full sm:w-auto">
                  Watch 3D Preview
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={16} className="text-success" />
                <span>Licensed Operators</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Star" size={16} className="text-warning" />
                <span>4.9/5 Rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={16} className="text-primary" />
                <span>10,000+ Happy Travelers</span>
              </div>
            </div>
          </div>

          {/* 3D Globe */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div 
                ref={mountRef} 
                className={`w-80 h-80 sm:w-96 sm:h-96 rounded-full transition-opacity duration-1000 ${
                  isLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
              
              {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                </div>
              )}

              {/* Floating destination labels */}
              {isLoaded && (
                <div className="absolute inset-0 pointer-events-none">
                  {destinations?.map((dest, index) => (
                    <div
                      key={dest?.name}
                      className="absolute animate-pulse"
                      style={{
                        top: `${20 + index * 15}%`,
                        right: `${10 + index * 10}%`,
                        animationDelay: `${index * 0.5}s`
                      }}
                    >
                      <div className="bg-card/90 backdrop-blur-sm border border-border rounded-lg px-3 py-1 shadow-organic-sm">
                        <span className="text-xs font-medium text-foreground">{dest?.name}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center space-y-2 text-muted-foreground">
          <span className="text-sm font-medium">Explore More</span>
          <Icon name="ChevronDown" size={20} />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;