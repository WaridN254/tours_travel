import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const DestinationOverview = ({ destination }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'Info' },
    { id: 'wildlife', label: 'Wildlife', icon: 'Binoculars' },
    { id: 'seasons', label: 'Best Times', icon: 'Calendar' },
    { id: 'conservation', label: 'Conservation', icon: 'Leaf' }
  ];

  const wildlifeHighlights = [
    {
      name: "African Elephants",
      description: "Largest herds in East Africa with over 3,000 individuals",
      image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=300&h=200&fit=crop",
      bestTime: "Year-round",
      rarity: "Common"
    },
    {
      name: "Lions",
      description: "Famous tree-climbing lions unique to this region",
      image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=300&h=200&fit=crop",
      bestTime: "Dry season",
      rarity: "Frequent"
    },
    {
      name: "Leopards",
      description: "Elusive big cats often spotted during night drives",
      image: "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?w=300&h=200&fit=crop",
      bestTime: "Early morning",
      rarity: "Rare"
    },
    {
      name: "Cheetahs",
      description: "Fastest land animals hunting in open grasslands",
      image: "https://images.unsplash.com/photo-1539681664639-54042c4b5b3d?w=300&h=200&fit=crop",
      bestTime: "Morning",
      rarity: "Uncommon"
    }
  ];

  const seasonalInfo = [
    {
      season: "Dry Season",
      months: "June - October",
      highlights: "Best wildlife viewing, Great Migration, Clear skies",
      weather: "25-30°C, Low humidity",
      pros: ["Excellent game viewing", "Minimal rainfall", "Easy road access"],
      cons: ["Higher prices", "More crowded", "Dusty conditions"]
    },
    {
      season: "Wet Season",
      months: "November - May",
      highlights: "Calving season, Lush landscapes, Bird watching",
      weather: "20-28°C, High humidity",
      pros: ["Lower prices", "Fewer tourists", "Green scenery", "Baby animals"],
      cons: ["Some roads impassable", "Afternoon rains", "Animals dispersed"]
    }
  ];

  const renderOverview = () => (
    <div className="space-y-8">
      <div className="prose prose-lg max-w-none">
        <p className="text-foreground leading-relaxed">
          {destination?.fullDescription}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-card rounded-lg p-6 border border-border">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="MapPin" size={20} className="text-primary" />
            </div>
            <h3 className="font-heading font-semibold text-foreground">Location</h3>
          </div>
          <p className="text-muted-foreground">{destination?.location}</p>
        </div>

        <div className="bg-card rounded-lg p-6 border border-border">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="Maximize" size={20} className="text-success" />
            </div>
            <h3 className="font-heading font-semibold text-foreground">Size</h3>
          </div>
          <p className="text-muted-foreground">{destination?.size}</p>
        </div>

        <div className="bg-card rounded-lg p-6 border border-border">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <Icon name="Clock" size={20} className="text-accent" />
            </div>
            <h3 className="font-heading font-semibold text-foreground">Established</h3>
          </div>
          <p className="text-muted-foreground">{destination?.established}</p>
        </div>

        <div className="bg-card rounded-lg p-6 border border-border">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
              <Icon name="Users" size={20} className="text-warning" />
            </div>
            <h3 className="font-heading font-semibold text-foreground">Visitors</h3>
          </div>
          <p className="text-muted-foreground">{destination?.annualVisitors}</p>
        </div>
      </div>
    </div>
  );

  const renderWildlife = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {wildlifeHighlights?.map((animal, index) => (
          <div key={index} className="bg-card rounded-lg border border-border overflow-hidden hover-lift">
            <div className="aspect-video overflow-hidden">
              <Image
                src={animal?.image}
                alt={animal?.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-heading font-semibold text-foreground">
                  {animal?.name}
                </h3>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  animal?.rarity === 'Common' ? 'bg-success/10 text-success' :
                  animal?.rarity === 'Frequent' ? 'bg-primary/10 text-primary' :
                  animal?.rarity === 'Uncommon'? 'bg-warning/10 text-warning' : 'bg-error/10 text-error'
                }`}>
                  {animal?.rarity}
                </span>
              </div>
              <p className="text-muted-foreground mb-4">{animal?.description}</p>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Icon name="Clock" size={16} className="text-primary" />
                  <span className="text-foreground">{animal?.bestTime}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSeasons = () => (
    <div className="space-y-8">
      {seasonalInfo?.map((season, index) => (
        <div key={index} className="bg-card rounded-lg border border-border p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Calendar" size={24} className="text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-heading font-semibold text-foreground">
                {season?.season}
              </h3>
              <p className="text-muted-foreground">{season?.months}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-foreground mb-2">Highlights</h4>
              <p className="text-muted-foreground">{season?.highlights}</p>
              <div className="mt-3">
                <h5 className="font-medium text-foreground mb-1">Weather</h5>
                <p className="text-sm text-muted-foreground">{season?.weather}</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-success mb-2 flex items-center">
                <Icon name="Plus" size={16} className="mr-1" />
                Advantages
              </h4>
              <ul className="space-y-1">
                {season?.pros?.map((pro, idx) => (
                  <li key={idx} className="text-sm text-muted-foreground flex items-start">
                    <Icon name="Check" size={14} className="text-success mr-2 mt-0.5 flex-shrink-0" />
                    {pro}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-warning mb-2 flex items-center">
                <Icon name="Minus" size={16} className="mr-1" />
                Considerations
              </h4>
              <ul className="space-y-1">
                {season?.cons?.map((con, idx) => (
                  <li key={idx} className="text-sm text-muted-foreground flex items-start">
                    <Icon name="AlertTriangle" size={14} className="text-warning mr-2 mt-0.5 flex-shrink-0" />
                    {con}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderConservation = () => (
    <div className="space-y-8">
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
            <Icon name="Leaf" size={24} className="text-success" />
          </div>
          <div>
            <h3 className="text-xl font-heading font-semibold text-foreground">
              Conservation Efforts
            </h3>
            <p className="text-muted-foreground">Protecting wildlife for future generations</p>
          </div>
        </div>

        <div className="prose prose-lg max-w-none mb-6">
          <p className="text-foreground">
            {destination?.conservationDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Key Initiatives</h4>
            {destination?.conservationInitiatives?.map((initiative, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-success/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon name="Check" size={14} className="text-success" />
                </div>
                <div>
                  <h5 className="font-medium text-foreground">{initiative?.title}</h5>
                  <p className="text-sm text-muted-foreground">{initiative?.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Impact Statistics</h4>
            {destination?.impactStats?.map((stat, index) => (
              <div key={index} className="bg-muted rounded-lg p-4">
                <div className="text-2xl font-bold text-primary mb-1">{stat?.value}</div>
                <div className="text-sm font-medium text-foreground">{stat?.label}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat?.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'wildlife':
        return renderWildlife();
      case 'seasons':
        return renderSeasons();
      case 'conservation':
        return renderConservation();
      default:
        return renderOverview();
    }
  };

  return (
    <div className="bg-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
            Discover {destination?.name}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore comprehensive information about this incredible destination
          </p>
        </div>

        {/* Tabs Navigation */}
        <div className="flex flex-wrap justify-center mb-8 border-b border-border">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-6 py-3 font-medium transition-organic border-b-2 ${
                activeTab === tab?.id
                  ? 'text-primary border-primary' :'text-muted-foreground border-transparent hover:text-foreground hover:border-border'
              }`}
            >
              <Icon name={tab?.icon} size={18} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="min-h-[400px]">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default DestinationOverview;