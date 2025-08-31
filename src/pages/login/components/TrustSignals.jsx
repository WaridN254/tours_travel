import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const trustBadges = [
    {
      icon: 'Shield',
      title: 'SSL Secured',
      description: '256-bit encryption'
    },
    {
      icon: 'Award',
      title: 'Certified Operator',
      description: 'Licensed safari tours'
    },
    {
      icon: 'Users',
      title: '10,000+ Travelers',
      description: 'Trusted worldwide'
    },
    {
      icon: 'Star',
      title: '4.9/5 Rating',
      description: 'Excellent reviews'
    }
  ];

  const benefits = [
    'Access to exclusive safari packages',
    'Personalized booking history',
    'Priority customer support',
    'Special member discounts',
    'Faster checkout process'
  ];

  return (
    <div className="space-y-8">
      {/* Trust Badges */}
      <div className="bg-card rounded-xl p-6 border border-border shadow-organic-sm">
        <h3 className="text-lg font-heading font-semibold text-foreground mb-4 text-center">
          Your Security is Our Priority
        </h3>
        
        <div className="grid grid-cols-2 gap-4">
          {trustBadges?.map((badge, index) => (
            <div key={index} className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Icon name={badge?.icon} size={20} className="text-primary" />
              </div>
              <h4 className="text-sm font-medium text-foreground mb-1">
                {badge?.title}
              </h4>
              <p className="text-xs text-muted-foreground">
                {badge?.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      {/* Member Benefits */}
      <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl p-6 border border-primary/20">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Crown" size={20} className="text-primary" />
          <h3 className="text-lg font-heading font-semibold text-foreground">
            Member Benefits
          </h3>
        </div>
        
        <div className="space-y-3">
          {benefits?.map((benefit, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="w-5 h-5 bg-success rounded-full flex items-center justify-center flex-shrink-0">
                <Icon name="Check" size={12} color="white" />
              </div>
              <p className="text-sm text-foreground">{benefit}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Security Notice */}
      <div className="bg-muted/50 rounded-lg p-4 border border-border">
        <div className="flex items-start space-x-3">
          <Icon name="Lock" size={16} className="text-muted-foreground mt-0.5" />
          <div>
            <p className="text-sm text-foreground font-medium mb-1">
              Secure Connection
            </p>
            <p className="text-xs text-muted-foreground">
              Your personal information is protected with bank-level security. We never store your payment details.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustSignals;