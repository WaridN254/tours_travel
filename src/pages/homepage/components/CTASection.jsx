import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CTASection = () => {
  const quickActions = [
    {
      title: "Book a Safari",
      description: "Start planning your dream African adventure",
      icon: "Calendar",
      link: "/booking-flow",
      variant: "default"
    },
    {
      title: "Explore Destinations",
      description: "Discover amazing wildlife destinations",
      icon: "MapPin",
      link: "/tour-package-listings",
      variant: "outline"
    },
    {
      title: "View 3D Tours",
      description: "Experience virtual safari previews",
      icon: "Eye",
      link: "/destination-detail",
      variant: "outline"
    },
    {
      title: "Contact Expert",
      description: "Speak with our safari specialists",
      icon: "MessageCircle",
      link: "/login",
      variant: "outline"
    }
  ];

  const urgencyIndicators = [
    {
      icon: "Clock",
      text: "Limited availability for peak season"
    },
    {
      icon: "Users",
      text: "Small group sizes (max 8 people)"
    },
    {
      icon: "Percent",
      text: "Early bird discounts available"
    },
    {
      icon: "Shield",
      text: "Free cancellation up to 30 days"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-secondary/10 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <Image
          src="https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="Safari Background"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main CTA */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
            🚀 Ready for Adventure?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-heading font-bold text-foreground mb-6">
            Your African Safari
            <span className="text-primary block">Awaits You</span>
          </h2>
          <p className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto mb-8">
            Don't just dream about it – make it happen! Join thousands of adventurers who have experienced the magic of African wildlife with our expert-guided safaris.
          </p>

          {/* Primary CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/booking-flow">
              <Button size="xl" iconName="Calendar" iconPosition="left" className="text-lg px-8 py-4">
                Book Your Safari Now
              </Button>
            </Link>
            <Link to="/tour-package-listings">
              <Button variant="outline" size="xl" iconName="Search" iconPosition="left" className="text-lg px-8 py-4">
                Explore Packages
              </Button>
            </Link>
          </div>

          {/* Urgency Indicators */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12">
            {urgencyIndicators?.map((indicator, index) => (
              <div
                key={index}
                className="flex items-center justify-center space-x-2 p-3 bg-card/80 backdrop-blur-sm rounded-lg border border-border/50"
              >
                <Icon name={indicator?.icon} size={16} className="text-primary flex-shrink-0" />
                <span className="text-sm text-foreground text-center">{indicator?.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {quickActions?.map((action, index) => (
            <Link key={index} to={action?.link}>
              <div className="group bg-card/90 backdrop-blur-sm rounded-2xl p-6 text-center shadow-organic hover:shadow-organic-lg transition-organic duration-500 hover-lift border border-border/50">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-organic">
                  <Icon name={action?.icon} size={24} className="text-primary" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-2 group-hover:text-primary transition-organic">
                  {action?.title}
                </h3>
                <p className="text-sm text-text-secondary mb-4">
                  {action?.description}
                </p>
                <Button variant={action?.variant} size="sm" fullWidth iconName="ArrowRight" iconPosition="right">
                  Get Started
                </Button>
              </div>
            </Link>
          ))}
        </div>

        {/* Special Offer Banner */}
        <div className="bg-gradient-to-r from-accent via-primary to-secondary rounded-2xl p-8 text-center text-white mb-16">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Icon name="Zap" size={24} className="text-white" />
              <span className="text-lg font-heading font-semibold">Limited Time Offer</span>
              <Icon name="Zap" size={24} className="text-white" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-heading font-bold mb-4">
              Save 15% on Your First Safari
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Book before December 31st, 2024 and get exclusive early bird pricing on all safari packages. Plus, enjoy free airport transfers and welcome dinner!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking-flow">
                <Button variant="secondary" size="lg" iconName="Gift" iconPosition="left">
                  Claim Your Discount
                </Button>
              </Link>
              <Button variant="ghost" size="lg" iconName="Info" iconPosition="left" className="text-white border-white hover:bg-white/10">
                Terms & Conditions
              </Button>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-card/90 backdrop-blur-sm rounded-2xl p-8 border border-border/50">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-heading font-bold text-foreground mb-4">
                Need Help Planning Your Safari?
              </h3>
              <p className="text-text-secondary mb-6">
                Our safari experts are here to help you create the perfect African adventure. Get personalized recommendations, custom itineraries, and insider tips.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon name="Phone" size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Call Us</p>
                    <p className="text-sm text-muted-foreground">+254 700 123 456</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon name="Mail" size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Email Us</p>
                    <p className="text-sm text-muted-foreground">info@destinysafari.com</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon name="MessageCircle" size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Live Chat</p>
                    <p className="text-sm text-muted-foreground">Available 24/7</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-center lg:text-right">
              <div className="inline-block p-8 bg-primary/5 rounded-2xl">
                <Icon name="Headphones" size={64} className="text-primary mx-auto lg:mx-0 mb-4" />
                <p className="text-lg font-heading font-semibold text-foreground mb-2">
                  Expert Consultation
                </p>
                <p className="text-sm text-text-secondary mb-4">
                  Free 30-minute planning session
                </p>
                <Link to="/login">
                  <Button iconName="Calendar" iconPosition="left">
                    Schedule Call
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;