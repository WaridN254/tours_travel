import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InteractiveMap = ({ destination }) => {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [mapView, setMapView] = useState('satellite'); // satellite, terrain, roadmap

  const mapLocations = [
    {
      id: 1,
      name: "Main Gate",
      type: "entrance",
      coordinates: { lat: -2.3333, lng: 34.8333 },
      description: "Primary entrance with visitor center and parking facilities",
      facilities: ["Visitor Center", "Parking", "Restrooms", "Gift Shop"]
    },
    {
      id: 2,
      name: "Luxury Safari Lodge",
      type: "accommodation",
      coordinates: { lat: -2.3500, lng: 34.8500 },
      description: "Premium accommodation with panoramic views",
      facilities: ["Restaurant", "Spa", "Pool", "Game Viewing Deck"]
    },
    {
      id: 3,
      name: "Wildlife Viewing Point",
      type: "viewpoint",
      coordinates: { lat: -2.3200, lng: 34.8600 },
      description: "Best spot for wildlife photography and observation",
      facilities: ["Observation Deck", "Photography Hide", "Picnic Area"]
    },
    {
      id: 4,
      name: "Waterhole",
      type: "attraction",
      coordinates: { lat: -2.3400, lng: 34.8200 },
      description: "Natural watering hole attracting diverse wildlife",
      facilities: ["Viewing Platform", "Information Boards"]
    },
    {
      id: 5,
      name: "Pickup Point A",
      type: "pickup",
      coordinates: { lat: -2.3100, lng: 34.8100 },
      description: "Designated pickup location for tour groups",
      facilities: ["Waiting Area", "Information Kiosk"]
    }
  ];

  const getLocationIcon = (type) => {
    switch (type) {
      case 'entrance':
        return 'DoorOpen';
      case 'accommodation':
        return 'Home';
      case 'viewpoint':
        return 'Binoculars';
      case 'attraction':
        return 'Droplets';
      case 'pickup':
        return 'MapPin';
      default:
        return 'MapPin';
    }
  };

  const getLocationColor = (type) => {
    switch (type) {
      case 'entrance':
        return 'text-primary';
      case 'accommodation':
        return 'text-success';
      case 'viewpoint':
        return 'text-accent';
      case 'attraction':
        return 'text-blue-500';
      case 'pickup':
        return 'text-warning';
      default:
        return 'text-primary';
    }
  };

  const handleLocationClick = (location) => {
    setSelectedLocation(location);
  };

  return (
    <div className="bg-muted py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
            Explore the Location
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Interactive map showing key locations, facilities, and pickup points
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Container */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-lg border border-border overflow-hidden shadow-organic">
              {/* Map Controls */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center space-x-2">
                  <Icon name="Map" size={20} className="text-primary" />
                  <h3 className="font-heading font-semibold text-foreground">
                    {destination?.name} Map
                  </h3>
                </div>
                
                <div className="flex items-center space-x-2">
                  <select
                    value={mapView}
                    onChange={(e) => setMapView(e?.target?.value)}
                    className="px-3 py-1 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="satellite">Satellite</option>
                    <option value="terrain">Terrain</option>
                    <option value="roadmap">Roadmap</option>
                  </select>
                  
                  <Button variant="ghost" size="sm">
                    <Icon name="Maximize" size={16} />
                  </Button>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="relative h-96 lg:h-[500px]">
                <iframe
                  width="100%"
                  height="100%"
                  loading="lazy"
                  title={`${destination?.name} Location Map`}
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps?q=${destination?.coordinates?.lat},${destination?.coordinates?.lng}&z=12&output=embed`}
                  className="border-0"
                />
                
                {/* Custom Location Markers Overlay */}
                <div className="absolute inset-0 pointer-events-none">
                  {mapLocations?.map((location) => (
                    <div
                      key={location?.id}
                      className="absolute pointer-events-auto"
                      style={{
                        left: `${20 + (location?.id * 15)}%`,
                        top: `${30 + (location?.id * 10)}%`
                      }}
                    >
                      <button
                        onClick={() => handleLocationClick(location)}
                        className={`w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform ${
                          selectedLocation?.id === location?.id ? 'ring-2 ring-primary' : ''
                        }`}
                      >
                        <Icon 
                          name={getLocationIcon(location?.type)} 
                          size={16} 
                          className={getLocationColor(location?.type)}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Location Details Sidebar */}
          <div className="space-y-6">
            {/* Location List */}
            <div className="bg-card rounded-lg border border-border p-6">
              <h3 className="font-heading font-semibold text-foreground mb-4">
                Key Locations
              </h3>
              
              <div className="space-y-3">
                {mapLocations?.map((location) => (
                  <button
                    key={location?.id}
                    onClick={() => handleLocationClick(location)}
                    className={`w-full text-left p-3 rounded-lg transition-organic hover:bg-muted ${
                      selectedLocation?.id === location?.id ? 'bg-primary/10 border border-primary/20' : ''
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        selectedLocation?.id === location?.id ? 'bg-primary/20' : 'bg-muted'
                      }`}>
                        <Icon 
                          name={getLocationIcon(location?.type)} 
                          size={16} 
                          className={selectedLocation?.id === location?.id ? 'text-primary' : getLocationColor(location?.type)}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-foreground truncate">
                          {location?.name}
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {location?.description}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Location Details */}
            {selectedLocation && (
              <div className="bg-card rounded-lg border border-border p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon 
                      name={getLocationIcon(selectedLocation?.type)} 
                      size={20} 
                      className="text-primary"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">
                      {selectedLocation?.name}
                    </h3>
                    <p className="text-sm text-muted-foreground capitalize">
                      {selectedLocation?.type}
                    </p>
                  </div>
                </div>

                <p className="text-muted-foreground mb-4">
                  {selectedLocation?.description}
                </p>

                <div>
                  <h4 className="font-medium text-foreground mb-2">Available Facilities</h4>
                  <div className="space-y-2">
                    {selectedLocation?.facilities?.map((facility, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Icon name="Check" size={14} className="text-success" />
                        <span className="text-sm text-muted-foreground">{facility}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Icon name="Navigation" size={14} />
                      <span>Get Directions</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Share" size={14} />
                      <span>Share Location</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div className="bg-card rounded-lg border border-border p-6">
              <h3 className="font-heading font-semibold text-foreground mb-4">
                Quick Actions
              </h3>
              
              <div className="space-y-3">
                <Button variant="outline" fullWidth iconName="Download" iconPosition="left">
                  Download Map
                </Button>
                
                <Button variant="outline" fullWidth iconName="Navigation" iconPosition="left">
                  Get Directions
                </Button>
                
                <Button variant="outline" fullWidth iconName="Phone" iconPosition="left">
                  Contact Guide
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveMap;