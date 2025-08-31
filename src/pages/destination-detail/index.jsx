import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import VirtualTourModal from './components/VirtualTourModal';
import DestinationHero from './components/DestinationHero';
import DestinationOverview from './components/DestinationOverview';
import InteractiveMap from './components/InteractiveMap';
import PackageComparison from './components/PackageComparison';
import CustomerReviews from './components/CustomerReviews';
import FloatingBookingWidget from './components/FloatingBookingWidget';
import Breadcrumb from './components/Breadcrumb';
import SocialSharing from './components/SocialSharing';

const DestinationDetail = () => {
  const [isVirtualTourOpen, setIsVirtualTourOpen] = useState(false);

  // Mock destination data
  const destination = {
    id: 1,
    name: "Serengeti National Park",
    country: "Tanzania",
    heroDescription: "Experience the world's most spectacular wildlife migration in Africa's most famous national park. Home to over 2 million wildebeest, zebras, and gazelles.",
    fullDescription: `The Serengeti National Park is Tanzania's oldest and most popular national park, and a UNESCO World Heritage Site. The park is famous for its annual migration of over 1.5 million white-bearded wildebeest and 250,000 zebra, and for its numerous Nile crocodile and honey badger.\n\nThe climate is usually warm and dry, although there are two rainy seasons. The park covers 14,750 square kilometers of grassland plains, savanna, riverine forest, and woodlands. The park lies in northwestern Tanzania, bordered to the north by the Kenyan border, where it is continuous with the Masai Mara National Reserve.`,
    rating: 4.8,
    reviewCount: 1247,
    bestSeason: "June - October",
    groupSize: "2-12 people",
    startingPrice: 1299,
    packageCount: 8,
    location: "Northern Tanzania, East Africa",
    size: "14,750 km² (5,700 sq mi)",
    established: "1951",
    annualVisitors: "350,000+ annually",
    coordinates: {
      lat: -2.3333,
      lng: 34.8333
    },
    conservationDescription: `The Serengeti ecosystem is one of the most important conservation areas in Africa, protecting critical wildlife corridors and supporting local communities through sustainable tourism. Our conservation efforts focus on anti-poaching initiatives, community education, and habitat restoration.`,
    conservationInitiatives: [
      {
        title: "Anti-Poaching Program",
        description: "24/7 ranger patrols and advanced surveillance technology to protect wildlife"
      },
      {
        title: "Community Education",
        description: "Working with local schools and communities to promote conservation awareness"
      },
      {
        title: "Habitat Restoration",
        description: "Restoring degraded areas and maintaining wildlife corridors"
      },
      {
        title: "Research & Monitoring",
        description: "Ongoing wildlife population studies and ecosystem health monitoring"
      }
    ],
    impactStats: [
      {
        value: "95%",
        label: "Poaching Reduction",
        description: "Since 2015"
      },
      {
        value: "12,000+",
        label: "Students Educated",
        description: "Annual conservation programs"
      },
      {
        value: "500 km²",
        label: "Habitat Restored",
        description: "Over the past 5 years"
      },
      {
        value: "$2.5M",
        label: "Community Investment",
        description: "Annual local economic impact"
      }
    ]
  };

  const handleLaunchTour = () => {
    setIsVirtualTourOpen(true);
  };

  const handleCloseTour = () => {
    setIsVirtualTourOpen(false);
  };

  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>{destination?.name} - Safari Tours | Destiny Safari Tours</title>
        <meta 
          name="description" 
          content={`Discover ${destination?.name} with our premium safari packages. Experience incredible wildlife, luxury accommodations, and expert guides. Book your adventure today!`} 
        />
        <meta name="keywords" content={`${destination?.name}, safari, Tanzania, wildlife, tours, booking, adventure travel`} />
        <meta property="og:title" content={`${destination?.name} - Premium Safari Experience`} />
        <meta property="og:description" content={destination?.heroDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={window.location?.href} />
        <link rel="canonical" href={window.location?.href} />
      </Helmet>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <Header />

        {/* Breadcrumb Navigation */}
        <Breadcrumb destination={destination} />

        {/* Hero Section */}
        <DestinationHero 
          destination={destination} 
          onLaunchTour={handleLaunchTour}
        />

        {/* Destination Overview */}
        <DestinationOverview destination={destination} />

        {/* Interactive Map */}
        <InteractiveMap destination={destination} />

        {/* Package Comparison */}
        <PackageComparison destination={destination} />

        {/* Customer Reviews */}
        <CustomerReviews destination={destination} />

        {/* Social Sharing Section */}
        <div className="bg-background py-8 border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
              <div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-1">
                  Love this destination?
                </h3>
                <p className="text-muted-foreground">
                  Share your virtual tour experience with friends and family
                </p>
              </div>
              <SocialSharing destination={destination} />
            </div>
          </div>
        </div>

        {/* Virtual Tour Modal */}
        <VirtualTourModal
          isOpen={isVirtualTourOpen}
          onClose={handleCloseTour}
          destination={destination}
        />

        {/* Floating Booking Widget */}
        <FloatingBookingWidget destination={destination} />
      </div>
    </>
  );
};

export default DestinationDetail;