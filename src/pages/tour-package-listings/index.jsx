import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import SearchIntegration from '../../components/ui/SearchIntegration';
import FilterSidebar from './components/FilterSidebar';
import SortingControls from './components/SortingControls';
import ActiveFilters from './components/ActiveFilters';
import PackageGrid from './components/PackageGrid';
import LoadingSkeletons from './components/LoadingSkeletons';
import ThreeDPreviewModal from './components/ThreeDPreviewModal';
import Button from '../../components/ui/Button';


const TourPackageListings = () => {
  const [packages, setPackages] = useState([]);
  const [filteredPackages, setFilteredPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [filters, setFilters] = useState({
    locations: [],
    packageTypes: [],
    minBudget: 500,
    maxBudget: 5000,
    minDuration: 1,
    maxDuration: 14,
    searchQuery: ''
  });
  const [sortBy, setSortBy] = useState('popularity');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [show3DModal, setShow3DModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMorePages, setHasMorePages] = useState(true);

  // Mock packages data
  const mockPackages = [
    {
      id: 1,
      title: "Serengeti Wildlife Safari Adventure",
      location: "Tanzania",
      duration: 7,
      price: 2850,
      originalPrice: 3200,
      discount: 11,
      rating: 4.8,
      reviewCount: 124,
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&h=600&fit=crop",
      isPopular: true,
      minGroupSize: 2,
      maxGroupSize: 8,
      description: `Experience the ultimate wildlife safari in the world-famous Serengeti National Park. Witness the Great Migration, spot the Big Five, and immerse yourself in the breathtaking landscapes of Tanzania's premier safari destination.`,
      highlights: [
        "Witness the Great Migration (seasonal)",
        "Big Five game viewing opportunities",
        "Professional safari guide included",
        "Luxury tented accommodation",
        "All meals and park fees included"
      ],
      pickupPoints: ["Arusha Airport", "Kilimanjaro Airport", "Arusha Town"]
    },
    {
      id: 2,
      title: "Masai Mara Cultural Safari Experience",
      location: "Kenya",
      duration: 5,
      price: 1950,
      rating: 4.6,
      reviewCount: 89,
      image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800&h=600&fit=crop",
      minGroupSize: 1,
      maxGroupSize: 12,
      description: `Combine wildlife viewing with authentic cultural experiences in Kenya's Masai Mara. Meet the Masai people, learn about their traditions, and enjoy incredible game drives in one of Africa's most famous reserves.`,
      highlights: [
        "Masai village cultural visit",
        "Traditional dance performances",
        "Game drives in Masai Mara",
        "Hot air balloon safari option",
        "Local guide and interpreter"
      ],
      pickupPoints: ["Nairobi Airport", "Wilson Airport", "Nairobi Hotels"]
    },
    {
      id: 3,
      title: "Gorilla Trekking Uganda Adventure",
      location: "Uganda",
      duration: 4,
      price: 3200,
      rating: 4.9,
      reviewCount: 67,
      image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&h=600&fit=crop",
      isPopular: true,
      minGroupSize: 1,
      maxGroupSize: 6,
      description: `Embark on a once-in-a-lifetime gorilla trekking experience in Uganda's Bwindi Impenetrable Forest. Get up close with mountain gorillas in their natural habitat and support conservation efforts.`,
      highlights: [
        "Mountain gorilla trekking permit included",
        "Expert local guides",
        "Bwindi Impenetrable Forest exploration",
        "Conservation education program",
        "Certificate of participation"
      ],
      pickupPoints: ["Entebbe Airport", "Kampala City", "Kabale Town"]
    },
    {
      id: 4,
      title: "Kilimanjaro Base Camp Trek",
      location: "Tanzania",
      duration: 6,
      price: 2400,
      originalPrice: 2800,
      discount: 14,
      rating: 4.7,
      reviewCount: 156,
      image: "https://images.unsplash.com/photo-1609198092458-38a293c7ac4b?w=800&h=600&fit=crop",
      minGroupSize: 2,
      maxGroupSize: 10,
      description: `Challenge yourself with a trek to Kilimanjaro Base Camp. Experience diverse ecosystems, stunning views, and the satisfaction of reaching Africa's highest peak base camp.`,
      highlights: [
        "Professional mountain guides",
        "All camping equipment provided",
        "Diverse ecosystem exploration",
        "Base camp certificate",
        "Porter support included"
      ],
      pickupPoints: ["Kilimanjaro Airport", "Moshi Town", "Arusha"]
    },
    {
      id: 5,
      title: "Luxury Ngorongoro Crater Safari",
      location: "Tanzania",
      duration: 3,
      price: 4200,
      rating: 4.9,
      reviewCount: 78,
      image: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=800&h=600&fit=crop",
      minGroupSize: 2,
      maxGroupSize: 6,
      description: `Experience the luxury of safari in the Ngorongoro Crater, often called Africa's Eden. Stay in premium lodges and enjoy exclusive game viewing in this UNESCO World Heritage Site.`,
      highlights: [
        "Luxury lodge accommodation",
        "Private game drives",
        "Crater rim walks",
        "Gourmet meals included",
        "Professional photography guide"
      ],
      pickupPoints: ["Arusha Airport", "Karatu Town"]
    },
    {
      id: 6,
      title: "Lake Nakuru Flamingo Safari",
      location: "Kenya",
      duration: 2,
      price: 850,
      rating: 4.4,
      reviewCount: 92,
      image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=600&fit=crop",
      minGroupSize: 1,
      maxGroupSize: 15,
      description: `Witness thousands of flamingos at Lake Nakuru National Park. This short safari is perfect for those with limited time who want to experience Kenya's incredible birdlife and wildlife.`,
      highlights: [
        "Flamingo viewing at Lake Nakuru",
        "Rhino sanctuary visit",
        "Bird watching opportunities",
        "Baboon cliff viewpoint",
        "Day trip from Nairobi"
      ],
      pickupPoints: ["Nairobi Hotels", "Nairobi Airport"]
    }
  ];

  // Initialize packages on component mount
  useEffect(() => {
    const initializePackages = () => {
      setLoading(true);
      // Simulate API call delay
      setTimeout(() => {
        setPackages(mockPackages);
        setFilteredPackages(mockPackages);
        setLoading(false);
      }, 1000);
    };

    initializePackages();
  }, []);

  // Filter and sort packages
  useEffect(() => {
    let filtered = [...packages];

    // Apply search filter
    if (filters?.searchQuery) {
      filtered = filtered?.filter(pkg =>
        pkg?.title?.toLowerCase()?.includes(filters?.searchQuery?.toLowerCase()) ||
        pkg?.location?.toLowerCase()?.includes(filters?.searchQuery?.toLowerCase()) ||
        pkg?.description?.toLowerCase()?.includes(filters?.searchQuery?.toLowerCase())
      );
    }

    // Apply location filter
    if (filters?.locations?.length > 0) {
      filtered = filtered?.filter(pkg =>
        filters?.locations?.some(location =>
          pkg?.location?.toLowerCase()?.includes(location?.toLowerCase())
        )
      );
    }

    // Apply package type filter (mock implementation)
    if (filters?.packageTypes?.length > 0) {
      filtered = filtered?.filter(pkg => {
        const packageType = pkg?.title?.toLowerCase();
        return filters?.packageTypes?.some(type => {
          switch (type) {
            case 'wildlife':
              return packageType?.includes('safari') || packageType?.includes('wildlife');
            case 'cultural':
              return packageType?.includes('cultural') || packageType?.includes('masai');
            case 'adventure':
              return packageType?.includes('trek') || packageType?.includes('adventure');
            case 'luxury':
              return packageType?.includes('luxury') || pkg?.price > 3000;
            case 'budget':
              return pkg?.price < 1500;
            case 'honeymoon':
              return packageType?.includes('romantic') || pkg?.minGroupSize === 2;
            default:
              return false;
          }
        });
      });
    }

    // Apply budget filter
    filtered = filtered?.filter(pkg =>
      pkg?.price >= filters?.minBudget && pkg?.price <= filters?.maxBudget
    );

    // Apply duration filter
    filtered = filtered?.filter(pkg =>
      pkg?.duration >= filters?.minDuration && pkg?.duration <= filters?.maxDuration
    );

    // Apply sorting
    filtered?.sort((a, b) => {
      switch (sortBy) {
        case 'price_low':
          return a?.price - b?.price;
        case 'price_high':
          return b?.price - a?.price;
        case 'rating':
          return b?.rating - a?.rating;
        case 'duration_short':
          return a?.duration - b?.duration;
        case 'duration_long':
          return b?.duration - a?.duration;
        case 'newest':
          return b?.id - a?.id;
        case 'popularity':
        default:
          return (b?.reviewCount || 0) - (a?.reviewCount || 0);
      }
    });

    setFilteredPackages(filtered);
  }, [packages, filters, sortBy]);

  const handleFilterChange = useCallback((newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilters({
      locations: [],
      packageTypes: [],
      minBudget: 500,
      maxBudget: 5000,
      minDuration: 1,
      maxDuration: 14,
      searchQuery: ''
    });
    setCurrentPage(1);
  }, []);

  const handleSearch = useCallback((query) => {
    setFilters(prev => ({ ...prev, searchQuery: query }));
    setCurrentPage(1);
  }, []);

  const handleSortChange = useCallback((newSortBy) => {
    setSortBy(newSortBy);
    setCurrentPage(1);
  }, []);

  const handleViewModeChange = useCallback((newViewMode) => {
    setViewMode(newViewMode);
  }, []);

  const handleView3D = useCallback((pkg) => {
    setSelectedPackage(pkg);
    setShow3DModal(true);
  }, []);

  const handleClose3DModal = useCallback(() => {
    setShow3DModal(false);
    setSelectedPackage(null);
  }, []);

  const handleLoadMore = useCallback(() => {
    if (loadingMore || !hasMorePages) return;
    
    setLoadingMore(true);
    // Simulate loading more packages
    setTimeout(() => {
      setCurrentPage(prev => prev + 1);
      setLoadingMore(false);
      // Simulate no more pages after page 3
      if (currentPage >= 2) {
        setHasMorePages(false);
      }
    }, 1000);
  }, [loadingMore, hasMorePages, currentPage]);

  // Infinite scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement?.scrollTop
        >= document.documentElement?.offsetHeight - 1000
      ) {
        handleLoadMore();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleLoadMore]);

  return (
    <>
      <Helmet>
        <title>Safari Tour Packages - Destiny Safari Tours</title>
        <meta name="description" content="Discover amazing safari tour packages across East Africa. Browse wildlife safaris, cultural tours, and adventure packages in Kenya, Tanzania, Uganda, and Rwanda." />
        <meta name="keywords" content="safari tours, wildlife safari, East Africa tours, Kenya safari, Tanzania safari, Uganda gorilla trekking" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Main Content */}
        <main className="pt-16">
          {/* Search Section */}
          <div className="bg-card border-b border-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="text-center mb-6">
                <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-2">
                  Discover Safari Adventures
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Explore our curated collection of safari packages across East Africa. 
                  From wildlife encounters to cultural experiences, find your perfect adventure.
                </p>
              </div>
              
              <SearchIntegration
                placeholder="Search destinations, tours, or experiences..."
                onSearch={handleSearch}
                onFilterChange={handleFilterChange}
                showFilters={true}
                className="max-w-2xl mx-auto"
              />
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex">
              {/* Filter Sidebar */}
              <div className="hidden lg:block w-80 flex-shrink-0">
                <div className="sticky top-20">
                  <FilterSidebar
                    filters={filters}
                    onFilterChange={handleFilterChange}
                    onClearFilters={handleClearFilters}
                    isVisible={true}
                    onClose={() => setShowFilters(false)}
                    packageCount={filteredPackages?.length}
                  />
                </div>
              </div>

              {/* Main Content Area */}
              <div className="flex-1 lg:ml-6">
                {/* Sorting Controls */}
                <SortingControls
                  sortBy={sortBy}
                  onSortChange={handleSortChange}
                  viewMode={viewMode}
                  onViewModeChange={handleViewModeChange}
                  sortOrder="asc"
                />

                {/* Active Filters */}
                <ActiveFilters
                  filters={filters}
                  onRemoveFilter={handleFilterChange}
                  onClearAll={handleClearFilters}
                />

                {/* Package Grid */}
                <div className="py-6">
                  {loading ? (
                    <LoadingSkeletons count={6} viewMode={viewMode} />
                  ) : (
                    <>
                      <PackageGrid
                        packages={filteredPackages}
                        onView3D={handleView3D}
                        viewMode={viewMode}
                      />
                      
                      {/* Load More */}
                      {loadingMore && (
                        <div className="mt-8">
                          <LoadingSkeletons count={3} viewMode={viewMode} />
                        </div>
                      )}
                      
                      {!hasMorePages && filteredPackages?.length > 0 && (
                        <div className="text-center mt-8 py-6">
                          <p className="text-muted-foreground">
                            You've seen all available packages
                          </p>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Mobile Filter Button */}
        <div className="fixed bottom-6 right-6 lg:hidden z-40">
          <Button
            variant="default"
            size="lg"
            onClick={() => setShowFilters(true)}
            iconName="SlidersHorizontal"
            iconPosition="left"
            className="shadow-organic-lg"
          >
            Filters
          </Button>
        </div>

        {/* Mobile Filter Sidebar */}
        <FilterSidebar
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
          isVisible={showFilters}
          onClose={() => setShowFilters(false)}
          packageCount={filteredPackages?.length}
        />

        {/* 3D Preview Modal */}
        <ThreeDPreviewModal
          isOpen={show3DModal}
          onClose={handleClose3DModal}
          pkg={selectedPackage}
        />
      </div>
    </>
  );
};

export default TourPackageListings;