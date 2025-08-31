import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const FeaturedDestinations = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const destinations = [
    {
      id: 1,
      name: "Serengeti National Park",
      country: "Tanzania",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      price: "$2,450",
      duration: "7 Days",
      rating: 4.9,
      reviews: 324,
      highlights: ["Great Migration", "Big Five", "Hot Air Balloon"],
      description: "Witness the greatest wildlife spectacle on Earth during the Great Migration season.",
      badge: "Most Popular"
    },
    {
      id: 2,
      name: "Masai Mara Reserve",
      country: "Kenya",
      image: "https://images.unsplash.com/photo-1549366021-9f761d040a94?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      price: "$1,890",
      duration: "5 Days",
      rating: 4.8,
      reviews: 267,
      highlights: ["Wildebeest Migration", "Masai Culture", "Game Drives"],
      description: "Experience authentic African culture while witnessing incredible wildlife diversity.",
      badge: "Cultural Experience"
    },
    {
      id: 3,
      name: "Ngorongoro Crater",
      country: "Tanzania",
      image: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      price: "$3,200",
      duration: "4 Days",
      rating: 4.9,
      reviews: 189,
      highlights: ["Crater Floor", "Black Rhino", "Luxury Lodges"],
      description: "Explore the world's largest inactive volcanic caldera, home to diverse wildlife.",
      badge: "Luxury"
    },
    {
      id: 4,
      name: "Queen Elizabeth Park",
      country: "Uganda",
      image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      price: "$1,650",
      duration: "6 Days",
      rating: 4.7,
      reviews: 156,
      highlights: ["Tree Climbing Lions", "Boat Safari", "Chimpanzee Tracking"],
      description: "Discover unique tree-climbing lions and diverse ecosystems in Uganda\'s gem.",
      badge: "Adventure"
    },
    {
      id: 5,
      name: "Amboseli National Park",
      country: "Kenya",
      image: "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      price: "$2,100",
      duration: "4 Days",
      rating: 4.8,
      reviews: 203,
      highlights: ["Kilimanjaro Views", "Elephant Herds", "Masai Villages"],
      description: "Stunning views of Mount Kilimanjaro backdrop with large elephant populations.",
      badge: "Scenic"
    },
    {
      id: 6,
      name: "Bwindi Impenetrable",
      country: "Uganda",
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      price: "$4,500",
      duration: "3 Days",
      rating: 4.9,
      reviews: 98,
      highlights: ["Mountain Gorillas", "Primate Tracking", "Forest Walks"],
      description: "Once-in-a-lifetime gorilla trekking experience in ancient rainforest.",
      badge: "Exclusive"
    }
  ];

  const getBadgeColor = (badge) => {
    const colors = {
      "Most Popular": "bg-accent text-accent-foreground",
      "Cultural Experience": "bg-secondary text-secondary-foreground",
      "Luxury": "bg-warning text-warning-foreground",
      "Adventure": "bg-success text-success-foreground",
      "Scenic": "bg-primary text-primary-foreground",
      "Exclusive": "bg-destructive text-destructive-foreground"
    };
    return colors?.[badge] || "bg-muted text-muted-foreground";
  };

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            🌍 Featured Destinations
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Explore Africa's Most
            <span className="text-primary block">Spectacular Wildlife</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            From the vast plains of Serengeti to the misty mountains of Bwindi, discover destinations that will leave you breathless with wonder and excitement.
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {destinations?.map((destination) => (
            <div
              key={destination?.id}
              className="group relative bg-card rounded-2xl overflow-hidden shadow-organic hover:shadow-organic-lg transition-organic duration-500 hover-lift"
              onMouseEnter={() => setHoveredCard(destination?.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={destination?.image}
                  alt={destination?.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getBadgeColor(destination?.badge)}`}>
                    {destination?.badge}
                  </span>
                </div>

                {/* 3D Tour Button */}
                <div className="absolute top-4 right-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="bg-background/80 backdrop-blur-sm hover:bg-background/90"
                  >
                    <Icon name="Eye" size={16} />
                  </Button>
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-heading font-semibold text-foreground mb-1 group-hover:text-primary transition-organic">
                      {destination?.name}
                    </h3>
                    <p className="text-sm text-muted-foreground flex items-center">
                      <Icon name="MapPin" size={14} className="mr-1" />
                      {destination?.country}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-primary">{destination?.price}</p>
                    <p className="text-sm text-muted-foreground">{destination?.duration}</p>
                  </div>
                </div>

                <p className="text-sm text-text-secondary mb-4 line-clamp-2">
                  {destination?.description}
                </p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {destination?.highlights?.slice(0, 3)?.map((highlight, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-muted text-muted-foreground rounded-md text-xs"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                {/* Rating and CTA */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      <Icon name="Star" size={14} className="text-warning fill-current" />
                      <span className="text-sm font-medium text-foreground ml-1">
                        {destination?.rating}
                      </span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      ({destination?.reviews} reviews)
                    </span>
                  </div>
                  
                  <Link to="/destination-detail" state={{ destination }}>
                    <Button
                      variant={hoveredCard === destination?.id ? "default" : "outline"}
                      size="sm"
                      iconName="ArrowRight"
                      iconPosition="right"
                    >
                      {hoveredCard === destination?.id ? "Book Now" : "View Details"}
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
            <Button size="lg" variant="outline" iconName="Grid3X3" iconPosition="left">
              View All Destinations
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDestinations;