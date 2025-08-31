import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const PopularPackages = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollContainerRef = useRef(null);

  const packages = [
    {
      id: 1,
      title: "Ultimate Big Five Safari",
      subtitle: "Kenya & Tanzania Explorer",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      duration: "12 Days",
      price: "$4,850",
      originalPrice: "$5,200",
      rating: 4.9,
      reviews: 156,
      destinations: ["Serengeti", "Masai Mara", "Ngorongoro"],
      highlights: ["Great Migration", "Big Five Guarantee", "Luxury Lodges", "Cultural Visits"],
      difficulty: "Moderate",
      groupSize: "Max 8 people",
      badge: "Best Seller",
      discount: "7% OFF"
    },
    {
      id: 2,
      title: "Gorilla Trekking Adventure",
      subtitle: "Uganda & Rwanda Experience",
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      duration: "8 Days",
      price: "$6,200",
      originalPrice: "$6,800",
      rating: 4.8,
      reviews: 89,
      destinations: ["Bwindi", "Volcanoes NP", "Queen Elizabeth"],
      highlights: ["Mountain Gorillas", "Golden Monkeys", "Boat Safari", "Local Communities"],
      difficulty: "Challenging",
      groupSize: "Max 6 people",
      badge: "Exclusive",
      discount: "9% OFF"
    },
    {
      id: 3,
      title: "Classic Kenya Safari",
      subtitle: "Masai Mara & Amboseli",
      image: "https://images.unsplash.com/photo-1549366021-9f761d040a94?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      duration: "7 Days",
      price: "$2,890",
      originalPrice: "$3,100",
      rating: 4.7,
      reviews: 234,
      destinations: ["Masai Mara", "Amboseli", "Lake Nakuru"],
      highlights: ["Wildebeest Migration", "Kilimanjaro Views", "Pink Flamingos", "Masai Culture"],
      difficulty: "Easy",
      groupSize: "Max 12 people",
      badge: "Popular",
      discount: "7% OFF"
    },
    {
      id: 4,
      title: "Tanzania Circuit Safari",
      subtitle: "Northern Parks Adventure",
      image: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      duration: "10 Days",
      price: "$3,750",
      originalPrice: "$4,000",
      rating: 4.8,
      reviews: 178,
      destinations: ["Serengeti", "Ngorongoro", "Tarangire", "Manyara"],
      highlights: ["Crater Floor", "Baobab Trees", "Tree Climbing Lions", "Soda Lakes"],
      difficulty: "Moderate",
      groupSize: "Max 10 people",
      badge: "Complete",
      discount: "6% OFF"
    },
    {
      id: 5,
      title: "Luxury Safari Experience",
      subtitle: "Premium Kenya & Tanzania",
      image: "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      duration: "14 Days",
      price: "$8,900",
      originalPrice: "$9,500",
      rating: 4.9,
      reviews: 67,
      destinations: ["Serengeti", "Masai Mara", "Amboseli", "Samburu"],
      highlights: ["5-Star Lodges", "Private Guides", "Hot Air Balloon", "Spa Treatments"],
      difficulty: "Easy",
      groupSize: "Max 4 people",
      badge: "Luxury",
      discount: "6% OFF"
    },
    {
      id: 6,
      title: "Budget Safari Adventure",
      subtitle: "Kenya Camping Safari",
      image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      duration: "5 Days",
      price: "$1,250",
      originalPrice: "$1,400",
      rating: 4.5,
      reviews: 298,
      destinations: ["Masai Mara", "Lake Nakuru"],
      highlights: ["Camping Experience", "Shared Transport", "Game Drives", "Cultural Visit"],
      difficulty: "Moderate",
      groupSize: "Max 16 people",
      badge: "Budget",
      discount: "11% OFF"
    }
  ];

  const getBadgeColor = (badge) => {
    const colors = {
      "Best Seller": "bg-accent text-accent-foreground",
      "Exclusive": "bg-destructive text-destructive-foreground",
      "Popular": "bg-primary text-primary-foreground",
      "Complete": "bg-secondary text-secondary-foreground",
      "Luxury": "bg-warning text-warning-foreground",
      "Budget": "bg-success text-success-foreground"
    };
    return colors?.[badge] || "bg-muted text-muted-foreground";
  };

  const getDifficultyColor = (difficulty) => {
    const colors = {
      "Easy": "text-success",
      "Moderate": "text-warning",
      "Challenging": "text-destructive"
    };
    return colors?.[difficulty] || "text-muted-foreground";
  };

  const scrollToSlide = (index) => {
    if (scrollContainerRef?.current) {
      const slideWidth = scrollContainerRef?.current?.children?.[0]?.offsetWidth;
      scrollContainerRef?.current?.scrollTo({
        left: slideWidth * index,
        behavior: 'smooth'
      });
      setCurrentSlide(index);
    }
  };

  const nextSlide = () => {
    const nextIndex = (currentSlide + 1) % packages?.length;
    scrollToSlide(nextIndex);
  };

  const prevSlide = () => {
    const prevIndex = currentSlide === 0 ? packages?.length - 1 : currentSlide - 1;
    scrollToSlide(prevIndex);
  };

  return (
    <section className="py-20 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
            🔥 Popular Packages
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Handpicked Safari
            <span className="text-primary block">Adventures</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Our most loved safari packages, carefully crafted to deliver unforgettable experiences with the best value for your adventure.
          </p>
        </div>

        {/* Mobile Carousel */}
        <div className="lg:hidden relative mb-8">
          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-auto scrollbar-hide snap-x snap-mandatory gap-6 pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {packages?.map((pkg) => (
              <div
                key={pkg?.id}
                className="flex-shrink-0 w-80 bg-card rounded-2xl overflow-hidden shadow-organic snap-start"
              >
                <div className="relative h-48">
                  <Image
                    src={pkg?.image}
                    alt={pkg?.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getBadgeColor(pkg?.badge)}`}>
                      {pkg?.badge}
                    </span>
                    <span className="px-2 py-1 bg-destructive text-destructive-foreground rounded-full text-xs font-medium">
                      {pkg?.discount}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-lg font-heading font-semibold text-foreground mb-1">
                        {pkg?.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{pkg?.subtitle}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-primary">{pkg?.price}</p>
                      <p className="text-sm text-muted-foreground line-through">{pkg?.originalPrice}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span className="flex items-center">
                        <Icon name="Calendar" size={14} className="mr-1" />
                        {pkg?.duration}
                      </span>
                      <span className="flex items-center">
                        <Icon name="Users" size={14} className="mr-1" />
                        {pkg?.groupSize?.split(' ')?.[1]} {pkg?.groupSize?.split(' ')?.[2]}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Icon name="Star" size={14} className="text-warning fill-current" />
                      <span className="text-sm font-medium text-foreground ml-1">
                        {pkg?.rating}
                      </span>
                    </div>
                  </div>

                  <Link to="/booking-flow" state={{ package: pkg }}>
                    <Button fullWidth iconName="Calendar" iconPosition="left">
                      Book Now
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Navigation */}
          <div className="flex justify-center space-x-2 mt-6">
            {packages?.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToSlide(index)}
                className={`w-2 h-2 rounded-full transition-organic ${
                  currentSlide === index ? 'bg-primary' : 'bg-border'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden lg:grid lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-12">
          {packages?.map((pkg) => (
            <div
              key={pkg?.id}
              className="group bg-card rounded-2xl overflow-hidden shadow-organic hover:shadow-organic-lg transition-organic duration-500 hover-lift"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={pkg?.image}
                  alt={pkg?.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getBadgeColor(pkg?.badge)}`}>
                    {pkg?.badge}
                  </span>
                  <span className="px-3 py-1 bg-destructive text-destructive-foreground rounded-full text-xs font-medium">
                    {pkg?.discount}
                  </span>
                </div>

                {/* Quick Actions */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="icon" className="bg-background/80 backdrop-blur-sm">
                    <Icon name="Heart" size={16} />
                  </Button>
                  <Button variant="ghost" size="icon" className="bg-background/80 backdrop-blur-sm">
                    <Icon name="Share2" size={16} />
                  </Button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-heading font-semibold text-foreground mb-1 group-hover:text-primary transition-organic">
                      {pkg?.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">{pkg?.subtitle}</p>
                    
                    {/* Destinations */}
                    <div className="flex flex-wrap gap-1 mb-3">
                      {pkg?.destinations?.slice(0, 3)?.map((dest, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-primary/10 text-primary rounded-md text-xs"
                        >
                          {dest}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="text-right ml-4">
                    <p className="text-2xl font-bold text-primary">{pkg?.price}</p>
                    <p className="text-sm text-muted-foreground line-through">{pkg?.originalPrice}</p>
                  </div>
                </div>

                {/* Package Details */}
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div className="flex items-center text-muted-foreground">
                    <Icon name="Calendar" size={14} className="mr-2" />
                    <span>{pkg?.duration}</span>
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <Icon name="Users" size={14} className="mr-2" />
                    <span>{pkg?.groupSize?.split(' ')?.slice(1)?.join(' ')}</span>
                  </div>
                  <div className={`flex items-center ${getDifficultyColor(pkg?.difficulty)}`}>
                    <Icon name="TrendingUp" size={14} className="mr-2" />
                    <span>{pkg?.difficulty}</span>
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <Icon name="Star" size={14} className="mr-2 text-warning fill-current" />
                    <span>{pkg?.rating} ({pkg?.reviews})</span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="mb-6">
                  <p className="text-sm font-medium text-foreground mb-2">Highlights:</p>
                  <div className="flex flex-wrap gap-1">
                    {pkg?.highlights?.slice(0, 4)?.map((highlight, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-muted text-muted-foreground rounded-md text-xs"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Link to="/destination-detail" state={{ package: pkg }} className="flex-1">
                    <Button variant="outline" fullWidth size="sm">
                      View Details
                    </Button>
                  </Link>
                  <Link to="/booking-flow" state={{ package: pkg }} className="flex-1">
                    <Button fullWidth size="sm" iconName="Calendar" iconPosition="left">
                      Book Now
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link to="/tour-package-listings">
            <Button size="lg" variant="outline" iconName="Package" iconPosition="left">
              View All Packages
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PopularPackages;