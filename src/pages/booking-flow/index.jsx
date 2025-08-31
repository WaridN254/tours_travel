import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import BookingProgressIndicator from '../../components/ui/BookingProgressIndicator';
import BookingStepOne from './components/BookingStepOne';
import BookingStepTwo from './components/BookingStepTwo';
import BookingStepThree from './components/BookingStepThree';
import BookingStepFour from './components/BookingStepFour';
import BookingSidebar from './components/BookingSidebar';

const BookingFlow = () => {
  const location = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    selectedPackage: null,
    travelers: 2,
    selectedDate: '',
    leadTraveler: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      nationality: '',
      passportNumber: '',
      emergencyContact: '',
      emergencyPhone: ''
    },
    additionalTravelers: [],
    pickupPoint: '',
    specialRequests: '',
    paymentMethod: '',
    paymentDetails: {},
    paymentResult: null,
    bookingStatus: 'pending',
    bookingReference: ''
  });

  // Mock selected package data - in real app this would come from route state or API
  const mockSelectedPackage = {
    id: 1,
    title: "5-Day Masai Mara Safari Adventure",
    description: "Experience the Great Migration and witness the Big Five in Kenya\'s most famous national reserve.",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&h=600&fit=crop",
    price: 2500,
    duration: "5 days, 4 nights",
    location: "Masai Mara, Kenya",
    maxGuests: 8,
    rating: 4.9,
    reviews: 127,
    includes: [
      "Accommodation in luxury safari lodge",
      "All meals and beverages",
      "Professional safari guide",
      "Game drives in 4x4 vehicles",
      "Airport transfers",
      "Park entrance fees"
    ],
    highlights: [
      "Witness the Great Migration",
      "Big Five game viewing",
      "Maasai cultural visit",
      "Hot air balloon safari (optional)",
      "Professional photography guidance"
    ]
  };

  useEffect(() => {
    // Initialize with package data from route state or use mock data
    const packageData = location?.state?.selectedPackage || mockSelectedPackage;
    setBookingData(prev => ({
      ...prev,
      selectedPackage: packageData
    }));

    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, [location?.state]);

  const handleNextStep = () => {
    setCurrentStep(prev => Math.min(prev + 1, 4));
    window.scrollTo(0, 0);
  };

  const handlePrevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    window.scrollTo(0, 0);
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <BookingStepOne
            selectedPackage={bookingData?.selectedPackage}
            onNext={handleNextStep}
            bookingData={bookingData}
            setBookingData={setBookingData}
          />
        );
      case 2:
        return (
          <BookingStepTwo
            onNext={handleNextStep}
            onBack={handlePrevStep}
            bookingData={bookingData}
            setBookingData={setBookingData}
          />
        );
      case 3:
        return (
          <BookingStepThree
            onNext={handleNextStep}
            onBack={handlePrevStep}
            bookingData={bookingData}
            setBookingData={setBookingData}
          />
        );
      case 4:
        return (
          <BookingStepFour
            bookingData={bookingData}
          />
        );
      default:
        return null;
    }
  };

  const getStepTitle = () => {
    const titles = {
      1: 'Package Selection',
      2: 'Travel Details',
      3: 'Payment',
      4: 'Confirmation'
    };
    return titles?.[currentStep];
  };

  const getStepDescription = () => {
    const descriptions = {
      1: 'Review your selected package and choose your travel preferences',
      2: 'Provide traveler information and pickup details',
      3: 'Complete your payment securely',
      4: 'Your booking is confirmed! Check your email for details'
    };
    return descriptions?.[currentStep];
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Progress Indicator */}
      <BookingProgressIndicator currentStep={currentStep} totalSteps={4} />
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2">
            {/* Step Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
                {getStepTitle()}
              </h1>
              <p className="text-lg text-muted-foreground">
                {getStepDescription()}
              </p>
            </div>
            
            {/* Step Content */}
            <div className="space-y-6">
              {renderCurrentStep()}
            </div>
          </div>
          
          {/* Sidebar - Hidden on confirmation step */}
          {currentStep < 4 && (
            <div className="lg:col-span-1">
              <BookingSidebar 
                bookingData={bookingData} 
                currentStep={currentStep}
              />
            </div>
          )}
        </div>
      </div>
      {/* Mobile Bottom Sheet for Sidebar on smaller screens */}
      {currentStep < 4 && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 z-30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total</p>
              <p className="text-lg font-semibold text-primary">
                ${(() => {
                  const subtotal = (bookingData?.travelers || 2) * 2500;
                  const fees = 175;
                  let processingFee = 0;
                  if (bookingData?.paymentMethod === 'card') {
                    processingFee = Math.round(subtotal * 0.029);
                  } else if (bookingData?.paymentMethod === 'paypal') {
                    processingFee = Math.round(subtotal * 0.035);
                  }
                  return (subtotal + fees + processingFee)?.toLocaleString();
                })()}
              </p>
            </div>
            
            <div className="text-right">
              <p className="text-sm text-muted-foreground">
                Step {currentStep} of 4
              </p>
              <p className="text-sm font-medium text-foreground">
                {bookingData?.travelers || 2} travelers • {bookingData?.selectedDate ? new Date(bookingData.selectedDate)?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'Select date'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingFlow;