import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BookingStepFour = ({ bookingData }) => {
  const { 
    bookingReference, 
    paymentResult, 
    leadTraveler, 
    selectedPackage,
    travelers,
    selectedDate,
    pickupPoint
  } = bookingData;

  useEffect(() => {
    // Scroll to top when confirmation loads
    window.scrollTo(0, 0);
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getPaymentMethodName = (method) => {
    const methods = {
      'mtn-momo': 'MTN Mobile Money',
      'airtel-money': 'Airtel Money',
      'card': 'Credit/Debit Card',
      'paypal': 'PayPal'
    };
    return methods?.[method] || method;
  };

  const getPickupPointName = (point) => {
    const points = {
      'hotel-pickup': 'Hotel Pickup (Nairobi CBD)',
      'airport-pickup': 'Jomo Kenyatta International Airport',
      'wilson-airport': 'Wilson Airport',
      'meeting-point': 'Safari Center Meeting Point',
      'custom': 'Custom Location'
    };
    return points?.[point] || point;
  };

  const handleDownloadInvoice = () => {
    // Mock invoice download
    const invoiceData = {
      bookingReference,
      customerName: `${leadTraveler?.firstName} ${leadTraveler?.lastName}`,
      email: leadTraveler?.email,
      packageName: selectedPackage?.title,
      travelers,
      date: selectedDate,
      amount: paymentResult?.amount,
      paymentMethod: getPaymentMethodName(paymentResult?.paymentMethod),
      transactionId: paymentResult?.transactionId
    };
    
    console.log('Downloading invoice:', invoiceData);
    // In a real app, this would generate and download a PDF
  };

  const handleSendConfirmation = () => {
    // Mock email sending
    console.log('Sending confirmation email to:', leadTraveler?.email);
    // In a real app, this would trigger an email
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Success Header */}
      <div className="text-center py-8">
        <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon name="CheckCircle" size={40} color="white" />
        </div>
        
        <h2 className="text-3xl font-heading font-bold text-foreground mb-2">
          Booking Confirmed!
        </h2>
        
        <p className="text-lg text-muted-foreground mb-4">
          Your safari adventure is all set. We can't wait to show you the wonders of Africa!
        </p>
        
        <div className="bg-success/10 border border-success/20 rounded-xl p-4 inline-block">
          <p className="text-sm text-success font-medium">
            Booking Reference: <span className="font-bold">{bookingReference}</span>
          </p>
        </div>
      </div>
      {/* Booking Details */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h3 className="text-xl font-heading font-semibold text-foreground mb-6">
          Booking Details
        </h3>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Package</p>
              <p className="text-foreground">{selectedPackage?.title}</p>
            </div>
            
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Travelers</p>
              <p className="text-foreground">{travelers} {travelers === 1 ? 'person' : 'people'}</p>
            </div>
            
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Departure Date</p>
              <p className="text-foreground">{formatDate(selectedDate)}</p>
            </div>
            
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Duration</p>
              <p className="text-foreground">{selectedPackage?.duration}</p>
            </div>
          </div>
          
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">Pickup Location</p>
            <p className="text-foreground">{getPickupPointName(pickupPoint)}</p>
          </div>
          
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">Lead Traveler</p>
            <p className="text-foreground">
              {leadTraveler?.firstName} {leadTraveler?.lastName}
            </p>
            <p className="text-sm text-muted-foreground">{leadTraveler?.email}</p>
          </div>
        </div>
      </div>
      {/* Payment Information */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h3 className="text-xl font-heading font-semibold text-foreground mb-6">
          Payment Information
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
              <Icon name="CheckCircle" size={20} className="text-success" />
            </div>
            <div>
              <p className="font-medium text-foreground">Payment Successful</p>
              <p className="text-sm text-muted-foreground">
                Transaction ID: {paymentResult?.transactionId}
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Payment Method</p>
              <p className="text-foreground">{getPaymentMethodName(paymentResult?.paymentMethod)}</p>
            </div>
            
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Amount Paid</p>
              <p className="text-foreground font-semibold">
                ${paymentResult?.amount?.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Next Steps */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h3 className="text-xl font-heading font-semibold text-foreground mb-6">
          What's Next?
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-sm font-medium text-primary">1</span>
            </div>
            <div>
              <p className="font-medium text-foreground">Confirmation Email</p>
              <p className="text-sm text-muted-foreground">
                You'll receive a detailed confirmation email within 5 minutes with your itinerary and important information.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-sm font-medium text-primary">2</span>
            </div>
            <div>
              <p className="font-medium text-foreground">Pre-Trip Contact</p>
              <p className="text-sm text-muted-foreground">
                Our team will contact you 48 hours before departure with final details and pickup arrangements.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-sm font-medium text-primary">3</span>
            </div>
            <div>
              <p className="font-medium text-foreground">Travel Documents</p>
              <p className="text-sm text-muted-foreground">
                Ensure your passport is valid for at least 6 months and check visa requirements for your nationality.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-sm font-medium text-primary">4</span>
            </div>
            <div>
              <p className="font-medium text-foreground">Packing Guide</p>
              <p className="text-sm text-muted-foreground">
                We'll send you a comprehensive packing guide with recommendations for your safari adventure.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Contact Information */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6">
        <div className="flex items-start space-x-3">
          <Icon name="Phone" size={20} className="text-primary mt-0.5" />
          <div>
            <h4 className="font-medium text-foreground mb-2">Need Help?</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Our customer support team is available 24/7 to assist you with any questions or concerns.
            </p>
            <div className="space-y-1 text-sm">
              <p className="text-foreground">
                <span className="font-medium">Phone:</span> +254 700 123 456
              </p>
              <p className="text-foreground">
                <span className="font-medium">Email:</span> support@destinysafari.com
              </p>
              <p className="text-foreground">
                <span className="font-medium">WhatsApp:</span> +254 700 123 456
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Button
          variant="outline"
          onClick={handleDownloadInvoice}
          iconName="Download"
          iconPosition="left"
          fullWidth
        >
          Download Invoice
        </Button>
        
        <Button
          variant="outline"
          onClick={handleSendConfirmation}
          iconName="Mail"
          iconPosition="left"
          fullWidth
        >
          Resend Email
        </Button>
        
        <Link to="/homepage" className="block">
          <Button
            variant="default"
            iconName="Home"
            iconPosition="left"
            fullWidth
          >
            Back to Home
          </Button>
        </Link>
      </div>
      {/* Social Sharing */}
      <div className="text-center pt-6 border-t border-border">
        <p className="text-sm text-muted-foreground mb-4">
          Share your excitement with friends and family!
        </p>
        
        <div className="flex justify-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            className="w-10 h-10 rounded-full"
          >
            <Icon name="Facebook" size={20} />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            className="w-10 h-10 rounded-full"
          >
            <Icon name="Twitter" size={20} />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            className="w-10 h-10 rounded-full"
          >
            <Icon name="Instagram" size={20} />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            className="w-10 h-10 rounded-full"
          >
            <Icon name="Share2" size={20} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BookingStepFour;