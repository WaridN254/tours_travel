import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TrustSignalsSection = () => {
  const certifications = [
    {
      name: "IATA Certified",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      description: "International Air Transport Association certified travel agent"
    },
    {
      name: "TATO Member",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      description: "Tanzania Association of Tour Operators member"
    },
    {
      name: "KATO Licensed",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      description: "Kenya Association of Tour Operators licensed"
    },
    {
      name: "AUTO Member",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      description: "Association of Uganda Tour Operators member"
    }
  ];

  const securityFeatures = [
    {
      icon: "Shield",
      title: "Secure Payments",
      description: "256-bit SSL encryption for all transactions"
    },
    {
      icon: "Lock",
      title: "Data Protection",
      description: "GDPR compliant data handling and privacy"
    },
    {
      icon: "CreditCard",
      title: "Multiple Payment Options",
      description: "Visa, Mastercard, PayPal, Mobile Money"
    },
    {
      icon: "Phone",
      title: "24/7 Support",
      description: "Round-the-clock customer assistance"
    }
  ];

  const conservationPartners = [
    {
      name: "WWF",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&q=80",
      description: "World Wildlife Fund conservation partner"
    },
    {
      name: "WCS",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&q=80",
      description: "Wildlife Conservation Society supporter"
    },
    {
      name: "African Parks",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&q=80",
      description: "African Parks conservation initiative"
    },
    {
      name: "Local Communities",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&q=80",
      description: "Supporting local community projects"
    }
  ];

  const awards = [
    {
      title: "Best Safari Operator 2024",
      organization: "African Travel Awards",
      year: "2024"
    },
    {
      title: "Excellence in Conservation",
      organization: "Wildlife Tourism Awards",
      year: "2024"
    },
    {
      title: "Top Rated Tour Company",
      organization: "TripAdvisor Travelers\' Choice",
      year: "2024"
    },
    {
      title: "Sustainable Tourism Leader",
      organization: "East Africa Tourism Board",
      year: "2023"
    }
  ];

  return (
    <section className="py-20 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-success/10 text-success rounded-full text-sm font-medium mb-4">
            🛡️ Trust & Safety
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-6">
            Your Safety & Trust
            <span className="text-primary block">Are Our Priority</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            We're committed to providing safe, responsible, and authentic safari experiences backed by industry certifications and conservation partnerships.
          </p>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <h3 className="text-2xl font-heading font-semibold text-foreground text-center mb-8">
            Industry Certifications
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications?.map((cert, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 text-center shadow-organic-sm hover:shadow-organic transition-organic hover-lift"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-lg overflow-hidden">
                  <Image
                    src={cert?.logo}
                    alt={cert?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="text-lg font-heading font-semibold text-foreground mb-2">
                  {cert?.name}
                </h4>
                <p className="text-sm text-text-secondary">
                  {cert?.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Security Features */}
        <div className="mb-16">
          <h3 className="text-2xl font-heading font-semibold text-foreground text-center mb-8">
            Security & Support
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {securityFeatures?.map((feature, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 text-center shadow-organic-sm hover:shadow-organic transition-organic hover-lift"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={feature?.icon} size={24} className="text-primary" />
                </div>
                <h4 className="text-lg font-heading font-semibold text-foreground mb-2">
                  {feature?.title}
                </h4>
                <p className="text-sm text-text-secondary">
                  {feature?.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Conservation Partners */}
        <div className="mb-16">
          <h3 className="text-2xl font-heading font-semibold text-foreground text-center mb-8">
            Conservation Partners
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {conservationPartners?.map((partner, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 text-center shadow-organic-sm hover:shadow-organic transition-organic hover-lift"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-lg overflow-hidden">
                  <Image
                    src={partner?.logo}
                    alt={partner?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="text-lg font-heading font-semibold text-foreground mb-2">
                  {partner?.name}
                </h4>
                <p className="text-sm text-text-secondary">
                  {partner?.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Awards & Recognition */}
        <div className="mb-16">
          <h3 className="text-2xl font-heading font-semibold text-foreground text-center mb-8">
            Awards & Recognition
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {awards?.map((award, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 text-center shadow-organic-sm hover:shadow-organic transition-organic hover-lift"
              >
                <div className="w-12 h-12 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Award" size={24} className="text-warning" />
                </div>
                <h4 className="text-lg font-heading font-semibold text-foreground mb-2">
                  {award?.title}
                </h4>
                <p className="text-sm text-text-secondary mb-1">
                  {award?.organization}
                </p>
                <p className="text-xs text-muted-foreground">
                  {award?.year}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="bg-gradient-to-r from-primary/10 via-secondary/5 to-accent/10 rounded-2xl p-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-heading font-bold text-primary mb-2">
                15+
              </div>
              <p className="text-sm text-muted-foreground">Years Experience</p>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-heading font-bold text-primary mb-2">
                99.8%
              </div>
              <p className="text-sm text-muted-foreground">Safety Record</p>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-heading font-bold text-primary mb-2">
                24/7
              </div>
              <p className="text-sm text-muted-foreground">Support Available</p>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-heading font-bold text-primary mb-2">
                100%
              </div>
              <p className="text-sm text-muted-foreground">Insured Tours</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSignalsSection;