import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const BookingStepTwo = ({ onNext, onBack, bookingData, setBookingData }) => {
  const [leadTraveler, setLeadTraveler] = useState(bookingData?.leadTraveler || {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    nationality: '',
    passportNumber: '',
    emergencyContact: '',
    emergencyPhone: ''
  });

  const [additionalTravelers, setAdditionalTravelers] = useState(
    bookingData?.additionalTravelers || []
  );

  const [pickupPoint, setPickupPoint] = useState(bookingData?.pickupPoint || '');
  const [specialRequests, setSpecialRequests] = useState(bookingData?.specialRequests || '');
  const [errors, setErrors] = useState({});
  const [expandedTraveler, setExpandedTraveler] = useState(null);

  const countryOptions = [
    { value: 'US', label: 'United States' },
    { value: 'UK', label: 'United Kingdom' },
    { value: 'CA', label: 'Canada' },
    { value: 'AU', label: 'Australia' },
    { value: 'DE', label: 'Germany' },
    { value: 'FR', label: 'France' },
    { value: 'KE', label: 'Kenya' },
    { value: 'TZ', label: 'Tanzania' },
    { value: 'UG', label: 'Uganda' },
    { value: 'RW', label: 'Rwanda' }
  ];

  const pickupOptions = [
    { value: 'hotel-pickup', label: 'Hotel Pickup (Nairobi CBD)' },
    { value: 'airport-pickup', label: 'Jomo Kenyatta International Airport' },
    { value: 'wilson-airport', label: 'Wilson Airport' },
    { value: 'meeting-point', label: 'Safari Center Meeting Point' },
    { value: 'custom', label: 'Custom Location' }
  ];

  const handleLeadTravelerChange = (field, value) => {
    const updated = { ...leadTraveler, [field]: value };
    setLeadTraveler(updated);
    setBookingData(prev => ({ ...prev, leadTraveler: updated }));
    
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleAdditionalTravelerChange = (index, field, value) => {
    const updated = [...additionalTravelers];
    if (!updated?.[index]) {
      updated[index] = {};
    }
    updated[index][field] = value;
    setAdditionalTravelers(updated);
    setBookingData(prev => ({ ...prev, additionalTravelers: updated }));
  };

  const addAdditionalTraveler = () => {
    const newTraveler = {
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      nationality: '',
      passportNumber: ''
    };
    setAdditionalTravelers([...additionalTravelers, newTraveler]);
  };

  const removeAdditionalTraveler = (index) => {
    const updated = additionalTravelers?.filter((_, i) => i !== index);
    setAdditionalTravelers(updated);
    setBookingData(prev => ({ ...prev, additionalTravelers: updated }));
  };

  const validateStep = () => {
    const newErrors = {};
    
    // Lead traveler validation
    if (!leadTraveler?.firstName?.trim()) newErrors.firstName = 'First name is required';
    if (!leadTraveler?.lastName?.trim()) newErrors.lastName = 'Last name is required';
    if (!leadTraveler?.email?.trim()) newErrors.email = 'Email is required';
    if (!leadTraveler?.phone?.trim()) newErrors.phone = 'Phone number is required';
    if (!leadTraveler?.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    if (!leadTraveler?.nationality) newErrors.nationality = 'Nationality is required';
    if (!leadTraveler?.passportNumber?.trim()) newErrors.passportNumber = 'Passport number is required';
    if (!leadTraveler?.emergencyContact?.trim()) newErrors.emergencyContact = 'Emergency contact is required';
    if (!leadTraveler?.emergencyPhone?.trim()) newErrors.emergencyPhone = 'Emergency phone is required';
    
    // Email validation
    if (leadTraveler?.email && !/\S+@\S+\.\S+/?.test(leadTraveler?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Pickup point validation
    if (!pickupPoint) newErrors.pickupPoint = 'Please select a pickup point';

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setBookingData(prev => ({
        ...prev,
        pickupPoint,
        specialRequests
      }));
      onNext();
    }
  };

  const totalTravelers = bookingData?.travelers || 2;
  const additionalTravelersNeeded = Math.max(0, totalTravelers - 1);

  // Ensure we have the right number of additional traveler slots
  React.useEffect(() => {
    if (additionalTravelers?.length < additionalTravelersNeeded) {
      const newTravelers = [...additionalTravelers];
      for (let i = additionalTravelers?.length; i < additionalTravelersNeeded; i++) {
        newTravelers?.push({
          firstName: '',
          lastName: '',
          dateOfBirth: '',
          nationality: '',
          passportNumber: ''
        });
      }
      setAdditionalTravelers(newTravelers);
    }
  }, [additionalTravelersNeeded, additionalTravelers?.length]);

  return (
    <div className="space-y-6">
      {/* Lead Traveler Information */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Icon name="User" size={20} className="text-primary" />
          <h4 className="text-lg font-heading font-semibold text-foreground">
            Lead Traveler Information
          </h4>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="First Name"
            type="text"
            value={leadTraveler?.firstName}
            onChange={(e) => handleLeadTravelerChange('firstName', e?.target?.value)}
            error={errors?.firstName}
            required
          />
          
          <Input
            label="Last Name"
            type="text"
            value={leadTraveler?.lastName}
            onChange={(e) => handleLeadTravelerChange('lastName', e?.target?.value)}
            error={errors?.lastName}
            required
          />
          
          <Input
            label="Email Address"
            type="email"
            value={leadTraveler?.email}
            onChange={(e) => handleLeadTravelerChange('email', e?.target?.value)}
            error={errors?.email}
            description="Booking confirmation will be sent here"
            required
          />
          
          <Input
            label="Phone Number"
            type="tel"
            value={leadTraveler?.phone}
            onChange={(e) => handleLeadTravelerChange('phone', e?.target?.value)}
            error={errors?.phone}
            placeholder="+1 (555) 123-4567"
            required
          />
          
          <Input
            label="Date of Birth"
            type="date"
            value={leadTraveler?.dateOfBirth}
            onChange={(e) => handleLeadTravelerChange('dateOfBirth', e?.target?.value)}
            error={errors?.dateOfBirth}
            required
          />
          
          <Select
            label="Nationality"
            options={countryOptions}
            value={leadTraveler?.nationality}
            onChange={(value) => handleLeadTravelerChange('nationality', value)}
            error={errors?.nationality}
            searchable
            required
          />
          
          <Input
            label="Passport Number"
            type="text"
            value={leadTraveler?.passportNumber}
            onChange={(e) => handleLeadTravelerChange('passportNumber', e?.target?.value)}
            error={errors?.passportNumber}
            required
          />
          
          <div className="md:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Emergency Contact Name"
                type="text"
                value={leadTraveler?.emergencyContact}
                onChange={(e) => handleLeadTravelerChange('emergencyContact', e?.target?.value)}
                error={errors?.emergencyContact}
                required
              />
              
              <Input
                label="Emergency Contact Phone"
                type="tel"
                value={leadTraveler?.emergencyPhone}
                onChange={(e) => handleLeadTravelerChange('emergencyPhone', e?.target?.value)}
                error={errors?.emergencyPhone}
                required
              />
            </div>
          </div>
        </div>
      </div>
      {/* Additional Travelers */}
      {additionalTravelersNeeded > 0 && (
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <Icon name="Users" size={20} className="text-primary" />
              <h4 className="text-lg font-heading font-semibold text-foreground">
                Additional Travelers ({additionalTravelersNeeded})
              </h4>
            </div>
          </div>
          
          <div className="space-y-4">
            {Array.from({ length: additionalTravelersNeeded })?.map((_, index) => {
              const traveler = additionalTravelers?.[index] || {};
              const isExpanded = expandedTraveler === index;
              
              return (
                <div key={index} className="border border-border rounded-lg">
                  <button
                    type="button"
                    onClick={() => setExpandedTraveler(isExpanded ? null : index)}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-muted transition-organic"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-primary">{index + 2}</span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">
                          {traveler?.firstName && traveler?.lastName 
                            ? `${traveler?.firstName} ${traveler?.lastName}`
                            : `Traveler ${index + 2}`
                          }
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {traveler?.nationality ? countryOptions?.find(c => c?.value === traveler?.nationality)?.label : 'Details needed'}
                        </p>
                      </div>
                    </div>
                    <Icon 
                      name="ChevronDown" 
                      size={16} 
                      className={`text-muted-foreground transition-transform ${isExpanded ? 'rotate-180' : ''}`} 
                    />
                  </button>
                  {isExpanded && (
                    <div className="p-4 border-t border-border">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                          label="First Name"
                          type="text"
                          value={traveler?.firstName || ''}
                          onChange={(e) => handleAdditionalTravelerChange(index, 'firstName', e?.target?.value)}
                        />
                        
                        <Input
                          label="Last Name"
                          type="text"
                          value={traveler?.lastName || ''}
                          onChange={(e) => handleAdditionalTravelerChange(index, 'lastName', e?.target?.value)}
                        />
                        
                        <Input
                          label="Date of Birth"
                          type="date"
                          value={traveler?.dateOfBirth || ''}
                          onChange={(e) => handleAdditionalTravelerChange(index, 'dateOfBirth', e?.target?.value)}
                        />
                        
                        <Select
                          label="Nationality"
                          options={countryOptions}
                          value={traveler?.nationality || ''}
                          onChange={(value) => handleAdditionalTravelerChange(index, 'nationality', value)}
                          searchable
                        />
                        
                        <Input
                          label="Passport Number"
                          type="text"
                          value={traveler?.passportNumber || ''}
                          onChange={(e) => handleAdditionalTravelerChange(index, 'passportNumber', e?.target?.value)}
                          className="md:col-span-2"
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
      {/* Pickup Information */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Icon name="MapPin" size={20} className="text-primary" />
          <h4 className="text-lg font-heading font-semibold text-foreground">
            Pickup Information
          </h4>
        </div>
        
        <div className="space-y-4">
          <Select
            label="Pickup Point"
            options={pickupOptions}
            value={pickupPoint}
            onChange={setPickupPoint}
            error={errors?.pickupPoint}
            description="We'll pick you up from your selected location"
            required
          />
          
          {pickupPoint === 'custom' && (
            <Input
              label="Custom Pickup Address"
              type="text"
              placeholder="Enter your pickup address"
              description="Please provide detailed address with landmarks"
            />
          )}
        </div>
      </div>
      {/* Special Requests */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="MessageSquare" size={20} className="text-primary" />
          <h4 className="text-lg font-heading font-semibold text-foreground">
            Special Requests
          </h4>
        </div>
        
        <textarea
          value={specialRequests}
          onChange={(e) => setSpecialRequests(e?.target?.value)}
          placeholder="Any dietary restrictions, accessibility needs, or special occasions we should know about?"
          className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-organic resize-none"
          rows={4}
        />
      </div>
      {/* Navigation Buttons */}
      <div className="flex flex-col md:flex-row gap-4 md:justify-between">
        <Button
          variant="outline"
          onClick={onBack}
          iconName="ArrowLeft"
          iconPosition="left"
          className="w-full md:w-auto"
        >
          Back to Package Details
        </Button>
        
        <Button
          onClick={handleNext}
          iconName="ArrowRight"
          iconPosition="right"
          className="w-full md:w-auto"
        >
          Continue to Payment
        </Button>
      </div>
    </div>
  );
};

export default BookingStepTwo;