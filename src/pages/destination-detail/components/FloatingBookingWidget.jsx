import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FloatingBookingWidget = ({ destination }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [guests, setGuests] = useState(2);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Show widget after scrolling past hero section
      setIsVisible(scrollPosition > windowHeight * 0.8);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Generate available dates (next 30 days, excluding some random dates)
  const generateAvailableDates = () => {
    const dates = [];
    const today = new Date();
    const unavailableDates = [3, 7, 14, 21, 28]; // Some random unavailable dates
    
    for (let i = 1; i <= 30; i++) {
      const date = new Date(today);
      date?.setDate(today?.getDate() + i);
      
      if (!unavailableDates?.includes(i)) {
        dates?.push({
          date: date?.toISOString()?.split('T')?.[0],
          display: date?.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric',
            weekday: 'short'
          }),
          available: Math.random() > 0.3 // 70% chance of availability
        });
      }
    }
    
    return dates;
  };

  const availableDates = generateAvailableDates();

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setIsCalendarOpen(false);
  };

  const incrementGuests = () => {
    if (guests < 12) setGuests(guests + 1);
  };

  const decrementGuests = () => {
    if (guests > 1) setGuests(guests - 1);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 w-80 max-w-[calc(100vw-2rem)]">
      <div className="bg-card border border-border rounded-lg shadow-organic-lg backdrop-blur-md">
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-heading font-semibold text-foreground">
                Quick Booking
              </h3>
              <p className="text-sm text-muted-foreground">
                {destination?.name}
              </p>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-primary">
                From ${destination?.startingPrice}
              </div>
              <div className="text-xs text-muted-foreground">
                per person
              </div>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <div className="p-4 space-y-4">
          {/* Date Selection */}
          <div className="relative">
            <label className="block text-sm font-medium text-foreground mb-2">
              Select Date
            </label>
            <button
              onClick={() => setIsCalendarOpen(!isCalendarOpen)}
              className="w-full flex items-center justify-between px-3 py-2 bg-background border border-border rounded-lg text-foreground hover:border-primary transition-organic"
            >
              <div className="flex items-center space-x-2">
                <Icon name="Calendar" size={16} className="text-primary" />
                <span className="text-sm">
                  {selectedDate 
                    ? new Date(selectedDate)?.toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric',
                        year: 'numeric'
                      })
                    : 'Choose date'
                  }
                </span>
              </div>
              <Icon 
                name="ChevronDown" 
                size={16} 
                className={`transition-transform ${isCalendarOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {/* Calendar Dropdown */}
            {isCalendarOpen && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-organic-lg z-50 max-h-48 overflow-y-auto">
                <div className="p-2">
                  {availableDates?.map((dateObj, index) => (
                    <button
                      key={index}
                      onClick={() => handleDateSelect(dateObj?.date)}
                      disabled={!dateObj?.available}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-organic ${
                        dateObj?.available
                          ? 'hover:bg-muted text-foreground'
                          : 'text-muted-foreground cursor-not-allowed opacity-50'
                      } ${selectedDate === dateObj?.date ? 'bg-primary/10 text-primary' : ''}`}
                    >
                      <span>{dateObj?.display}</span>
                      {!dateObj?.available && (
                        <span className="text-xs text-error">Full</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Guest Selection */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Guests
            </label>
            <div className="flex items-center justify-between px-3 py-2 bg-background border border-border rounded-lg">
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={16} className="text-primary" />
                <span className="text-sm text-foreground">
                  {guests} {guests === 1 ? 'Guest' : 'Guests'}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={decrementGuests}
                  disabled={guests <= 1}
                  className="w-6 h-6 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 disabled:opacity-50 disabled:cursor-not-allowed transition-organic"
                >
                  <Icon name="Minus" size={12} />
                </button>
                <span className="w-8 text-center text-sm font-medium text-foreground">
                  {guests}
                </span>
                <button
                  onClick={incrementGuests}
                  disabled={guests >= 12}
                  className="w-6 h-6 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 disabled:opacity-50 disabled:cursor-not-allowed transition-organic"
                >
                  <Icon name="Plus" size={12} />
                </button>
              </div>
            </div>
          </div>

          {/* Price Summary */}
          {selectedDate && (
            <div className="bg-muted rounded-lg p-3">
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-muted-foreground">
                  ${destination?.startingPrice} × {guests} guests
                </span>
                <span className="text-foreground">
                  ${destination?.startingPrice * guests}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-muted-foreground">Service fee</span>
                <span className="text-foreground">$99</span>
              </div>
              <div className="border-t border-border pt-2 mt-2">
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-foreground">Total</span>
                  <span className="text-primary">
                    ${destination?.startingPrice * guests + 99}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-2">
            <Link to="/booking-flow" className="block">
              <Button 
                fullWidth 
                disabled={!selectedDate}
                className="bg-primary hover:bg-primary/90"
              >
                Book Now
              </Button>
            </Link>
            
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" fullWidth>
                <Icon name="Heart" size={16} className="mr-2" />
                Save
              </Button>
              <Button variant="outline" size="sm" fullWidth>
                <Icon name="Share" size={16} className="mr-2" />
                Share
              </Button>
            </div>
          </div>

          {/* Availability Note */}
          <div className="text-center">
            <p className="text-xs text-muted-foreground">
              <Icon name="Clock" size={12} className="inline mr-1" />
              Free cancellation up to 24 hours before
            </p>
          </div>
        </div>

        {/* Minimize Button */}
        <button
          onClick={() => setIsVisible(false)}
          className="absolute -top-2 -left-2 w-6 h-6 bg-muted border border-border rounded-full flex items-center justify-center hover:bg-muted/80 transition-organic"
        >
          <Icon name="X" size={12} />
        </button>
      </div>
    </div>
  );
};

export default FloatingBookingWidget;