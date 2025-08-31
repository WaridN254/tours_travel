import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const BookingStepOne = ({ selectedPackage, onNext, bookingData, setBookingData }) => {
  const [travelers, setTravelers] = useState(bookingData?.travelers || 2);
  const [selectedDate, setSelectedDate] = useState(bookingData?.selectedDate || '');
  const [errors, setErrors] = useState({});

  const handleTravelersChange = (type) => {
    const newCount = type === 'increment' ? travelers + 1 : Math.max(1, travelers - 1);
    setTravelers(newCount);
    setBookingData(prev => ({ ...prev, travelers: newCount }));
  };

  const handleDateChange = (e) => {
    const date = e?.target?.value;
    setSelectedDate(date);
    setBookingData(prev => ({ ...prev, selectedDate: date }));
    if (errors?.date) {
      setErrors(prev => ({ ...prev, date: '' }));
    }
  };

  const validateStep = () => {
    const newErrors = {};
    
    if (!selectedDate) {
      newErrors.date = 'Please select a travel date';
    }
    
    if (travelers < 1) {
      newErrors.travelers = 'At least one traveler is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      onNext();
    }
  };

  // Mock availability data
  const availabilityData = {
    '2024-09-15': { available: true, price: 2500 },
    '2024-09-20': { available: true, price: 2800 },
    '2024-09-25': { available: false, price: 0 },
    '2024-10-01': { available: true, price: 2600 },
  };

  const getDateInfo = (date) => {
    return availabilityData?.[date] || { available: true, price: selectedPackage?.price };
  };

  const dateInfo = getDateInfo(selectedDate);
  const totalPrice = dateInfo?.price * travelers;

  return (
    <div className="space-y-6">
      {/* Package Summary */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden">
            <Image
              src={selectedPackage?.image}
              alt={selectedPackage?.title}
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex-1">
            <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
              {selectedPackage?.title}
            </h3>
            <p className="text-muted-foreground mb-4">
              {selectedPackage?.description}
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} className="text-primary" />
                <span className="text-foreground">{selectedPackage?.duration}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="MapPin" size={16} className="text-primary" />
                <span className="text-foreground">{selectedPackage?.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={16} className="text-primary" />
                <span className="text-foreground">Max {selectedPackage?.maxGuests}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Star" size={16} className="text-primary" />
                <span className="text-foreground">{selectedPackage?.rating} ({selectedPackage?.reviews})</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Date Selection */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h4 className="text-lg font-heading font-semibold text-foreground mb-4">
          Select Travel Date
        </h4>
        
        <div className="space-y-4">
          <Input
            type="date"
            label="Departure Date"
            value={selectedDate}
            onChange={handleDateChange}
            error={errors?.date}
            min={new Date()?.toISOString()?.split('T')?.[0]}
            required
          />
          
          {selectedDate && (
            <div className={`p-4 rounded-lg border ${
              dateInfo?.available 
                ? 'bg-success/10 border-success/20' :'bg-error/10 border-error/20'
            }`}>
              <div className="flex items-center space-x-2 mb-2">
                <Icon 
                  name={dateInfo?.available ? 'CheckCircle' : 'XCircle'} 
                  size={16} 
                  className={dateInfo?.available ? 'text-success' : 'text-error'} 
                />
                <span className={`font-medium ${
                  dateInfo?.available ? 'text-success' : 'text-error'
                }`}>
                  {dateInfo?.available ? 'Available' : 'Not Available'}
                </span>
              </div>
              {dateInfo?.available && (
                <p className="text-sm text-muted-foreground">
                  Price per person: ${dateInfo?.price?.toLocaleString()}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
      {/* Traveler Count */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h4 className="text-lg font-heading font-semibold text-foreground mb-4">
          Number of Travelers
        </h4>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-foreground">Travelers</p>
            <p className="text-sm text-muted-foreground">
              Ages 12 and above
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="icon"
              onClick={() => handleTravelersChange('decrement')}
              disabled={travelers <= 1}
            >
              <Icon name="Minus" size={16} />
            </Button>
            
            <span className="text-xl font-semibold text-foreground w-8 text-center">
              {travelers}
            </span>
            
            <Button
              variant="outline"
              size="icon"
              onClick={() => handleTravelersChange('increment')}
              disabled={travelers >= selectedPackage?.maxGuests}
            >
              <Icon name="Plus" size={16} />
            </Button>
          </div>
        </div>
        
        {errors?.travelers && (
          <p className="text-error text-sm mt-2">{errors?.travelers}</p>
        )}
      </div>
      {/* Pricing Summary */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h4 className="text-lg font-heading font-semibold text-foreground mb-4">
          Pricing Summary
        </h4>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">
              ${dateInfo?.price?.toLocaleString()} × {travelers} travelers
            </span>
            <span className="text-foreground font-medium">
              ${totalPrice?.toLocaleString()}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Service fee</span>
            <span className="text-foreground font-medium">$50</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Taxes</span>
            <span className="text-foreground font-medium">$125</span>
          </div>
          
          <div className="border-t border-border pt-3">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-foreground">Total</span>
              <span className="text-lg font-semibold text-primary">
                ${(totalPrice + 175)?.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* Continue Button */}
      <div className="flex justify-end">
        <Button
          onClick={handleNext}
          disabled={!selectedDate || !dateInfo?.available}
          iconName="ArrowRight"
          iconPosition="right"
          className="w-full md:w-auto"
        >
          Continue to Travel Details
        </Button>
      </div>
    </div>
  );
};

export default BookingStepOne;