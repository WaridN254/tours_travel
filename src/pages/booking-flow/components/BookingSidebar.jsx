import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const BookingSidebar = ({ bookingData, currentStep }) => {
  const { selectedPackage, travelers, selectedDate, leadTraveler } = bookingData;

  const calculateSubtotal = () => {
    const pricePerPerson = selectedDate ? 2500 : (selectedPackage?.price || 2500);
    return (travelers || 2) * pricePerPerson;
  };

  const calculateFees = () => {
    const serviceFee = 50;
    const taxes = 125;
    let processingFee = 0;
    
    if (bookingData?.paymentMethod === 'card') {
      processingFee = Math.round(calculateSubtotal() * 0.029);
    } else if (bookingData?.paymentMethod === 'paypal') {
      processingFee = Math.round(calculateSubtotal() * 0.035);
    }
    
    return { serviceFee, taxes, processingFee };
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const { serviceFee, taxes, processingFee } = calculateFees();
    return subtotal + serviceFee + taxes + processingFee;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Select date';
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getPickupPointName = (point) => {
    const points = {
      'hotel-pickup': 'Hotel Pickup (Nairobi CBD)',
      'airport-pickup': 'JKIA Airport',
      'wilson-airport': 'Wilson Airport',
      'meeting-point': 'Safari Center',
      'custom': 'Custom Location'
    };
    return points?.[point] || 'Not selected';
  };

  const fees = calculateFees();
  const total = calculateTotal();

  return (
    <div className="bg-card border border-border rounded-xl p-6 sticky top-24">
      <h3 className="text-lg font-heading font-semibold text-foreground mb-6">
        Booking Summary
      </h3>
      {/* Package Info */}
      {selectedPackage && (
        <div className="mb-6">
          <div className="w-full h-32 rounded-lg overflow-hidden mb-4">
            <Image
              src={selectedPackage?.image}
              alt={selectedPackage?.title}
              className="w-full h-full object-cover"
            />
          </div>
          
          <h4 className="font-semibold text-foreground mb-2">
            {selectedPackage?.title}
          </h4>
          
          <div className="space-y-2 text-sm">
            <div className="flex items-center space-x-2">
              <Icon name="Clock" size={14} className="text-muted-foreground" />
              <span className="text-muted-foreground">{selectedPackage?.duration}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Icon name="MapPin" size={14} className="text-muted-foreground" />
              <span className="text-muted-foreground">{selectedPackage?.location}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Icon name="Star" size={14} className="text-muted-foreground" />
              <span className="text-muted-foreground">
                {selectedPackage?.rating} ({selectedPackage?.reviews} reviews)
              </span>
            </div>
          </div>
        </div>
      )}
      {/* Trip Details */}
      <div className="space-y-4 mb-6 pb-6 border-b border-border">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Departure Date</span>
          <span className="text-sm font-medium text-foreground">
            {formatDate(selectedDate)}
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Travelers</span>
          <span className="text-sm font-medium text-foreground">
            {travelers || 2} {(travelers || 2) === 1 ? 'person' : 'people'}
          </span>
        </div>
        
        {bookingData?.pickupPoint && (
          <div className="flex justify-between items-start">
            <span className="text-sm text-muted-foreground">Pickup</span>
            <span className="text-sm font-medium text-foreground text-right">
              {getPickupPointName(bookingData?.pickupPoint)}
            </span>
          </div>
        )}
        
        {leadTraveler && leadTraveler?.firstName && (
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Lead Traveler</span>
            <span className="text-sm font-medium text-foreground">
              {leadTraveler?.firstName} {leadTraveler?.lastName}
            </span>
          </div>
        )}
      </div>
      {/* Pricing Breakdown */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">
            ${(calculateSubtotal() / (travelers || 2))?.toLocaleString()} × {travelers || 2} travelers
          </span>
          <span className="text-sm font-medium text-foreground">
            ${calculateSubtotal()?.toLocaleString()}
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Service fee</span>
          <span className="text-sm font-medium text-foreground">${fees?.serviceFee}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Taxes</span>
          <span className="text-sm font-medium text-foreground">${fees?.taxes}</span>
        </div>
        
        {fees?.processingFee > 0 && (
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Processing fee</span>
            <span className="text-sm font-medium text-foreground">${fees?.processingFee}</span>
          </div>
        )}
      </div>
      {/* Total */}
      <div className="border-t border-border pt-4">
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold text-foreground">Total</span>
          <span className="text-lg font-semibold text-primary">
            ${total?.toLocaleString()}
          </span>
        </div>
        
        {currentStep < 3 && (
          <p className="text-xs text-muted-foreground mt-2">
            Final price will be calculated at checkout
          </p>
        )}
      </div>
      {/* Security Badge */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Shield" size={16} className="text-success" />
          <span className="text-xs text-muted-foreground">
            Secure booking protected by SSL encryption
          </span>
        </div>
      </div>
      {/* Support Info */}
      <div className="mt-4 p-3 bg-muted rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="Phone" size={14} className="text-primary mt-0.5" />
          <div>
            <p className="text-xs font-medium text-foreground">Need help?</p>
            <p className="text-xs text-muted-foreground">
              Call us at +254 700 123 456
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSidebar;