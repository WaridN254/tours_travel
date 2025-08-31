import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const BookingStepThree = ({ onNext, onBack, bookingData, setBookingData }) => {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(bookingData?.paymentMethod || '');
  const [paymentDetails, setPaymentDetails] = useState(bookingData?.paymentDetails || {});
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [agreeToPrivacy, setAgreeToPrivacy] = useState(false);
  const [errors, setErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);

  const paymentMethods = [
    {
      id: 'mtn-momo',
      name: 'MTN Mobile Money',
      icon: 'Smartphone',
      description: 'Pay with MTN MoMo',
      fees: 'No additional fees'
    },
    {
      id: 'airtel-money',
      name: 'Airtel Money',
      icon: 'Smartphone',
      description: 'Pay with Airtel Money',
      fees: 'No additional fees'
    },
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: 'CreditCard',
      description: 'Visa, Mastercard accepted',
      fees: '2.9% processing fee'
    },
    {
      id: 'paypal',
      name: 'PayPal',
      icon: 'Wallet',
      description: 'Pay with PayPal account',
      fees: '3.5% processing fee'
    }
  ];

  const handlePaymentMethodSelect = (methodId) => {
    setSelectedPaymentMethod(methodId);
    setPaymentDetails({});
    setBookingData(prev => ({ 
      ...prev, 
      paymentMethod: methodId,
      paymentDetails: {}
    }));
    
    if (errors?.paymentMethod) {
      setErrors(prev => ({ ...prev, paymentMethod: '' }));
    }
  };

  const handlePaymentDetailChange = (field, value) => {
    const updated = { ...paymentDetails, [field]: value };
    setPaymentDetails(updated);
    setBookingData(prev => ({ ...prev, paymentDetails: updated }));
    
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validatePaymentDetails = () => {
    const newErrors = {};
    
    if (!selectedPaymentMethod) {
      newErrors.paymentMethod = 'Please select a payment method';
      setErrors(newErrors);
      return false;
    }

    switch (selectedPaymentMethod) {
      case 'mtn-momo': case'airtel-money':
        if (!paymentDetails?.phoneNumber) {
          newErrors.phoneNumber = 'Phone number is required';
        } else if (!/^\+?[0-9]{10,15}$/?.test(paymentDetails?.phoneNumber?.replace(/\s/g, ''))) {
          newErrors.phoneNumber = 'Please enter a valid phone number';
        }
        break;
        
      case 'card':
        if (!paymentDetails?.cardNumber) {
          newErrors.cardNumber = 'Card number is required';
        } else if (!/^\d{13,19}$/?.test(paymentDetails?.cardNumber?.replace(/\s/g, ''))) {
          newErrors.cardNumber = 'Please enter a valid card number';
        }
        
        if (!paymentDetails?.expiryDate) {
          newErrors.expiryDate = 'Expiry date is required';
        } else if (!/^(0[1-9]|1[0-2])\/\d{2}$/?.test(paymentDetails?.expiryDate)) {
          newErrors.expiryDate = 'Please enter a valid expiry date (MM/YY)';
        }
        
        if (!paymentDetails?.cvv) {
          newErrors.cvv = 'CVV is required';
        } else if (!/^\d{3,4}$/?.test(paymentDetails?.cvv)) {
          newErrors.cvv = 'Please enter a valid CVV';
        }
        
        if (!paymentDetails?.cardholderName) {
          newErrors.cardholderName = 'Cardholder name is required';
        }
        break;
        
      case 'paypal':
        if (!paymentDetails?.email) {
          newErrors.email = 'PayPal email is required';
        } else if (!/\S+@\S+\.\S+/?.test(paymentDetails?.email)) {
          newErrors.email = 'Please enter a valid email address';
        }
        break;
    }

    if (!agreeToTerms) {
      newErrors.terms = 'You must agree to the terms and conditions';
    }
    
    if (!agreeToPrivacy) {
      newErrors.privacy = 'You must agree to the privacy policy';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handlePayment = async () => {
    if (!validatePaymentDetails()) return;

    setIsProcessing(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Mock payment success
      const paymentResult = {
        success: true,
        transactionId: `TXN${Date.now()}`,
        paymentMethod: selectedPaymentMethod,
        amount: calculateTotal(),
        timestamp: new Date()?.toISOString()
      };
      
      setBookingData(prev => ({ 
        ...prev, 
        paymentResult,
        bookingStatus: 'confirmed',
        bookingReference: `DS${Date.now()?.toString()?.slice(-6)}`
      }));
      
      onNext();
    } catch (error) {
      setErrors({ payment: 'Payment processing failed. Please try again.' });
    } finally {
      setIsProcessing(false);
    }
  };

  const calculateSubtotal = () => {
    const travelers = bookingData?.travelers || 2;
    const pricePerPerson = bookingData?.selectedDate ? 2500 : 2500; // Mock price
    return travelers * pricePerPerson;
  };

  const calculateFees = () => {
    const subtotal = calculateSubtotal();
    const serviceFee = 50;
    const taxes = 125;
    
    let processingFee = 0;
    if (selectedPaymentMethod === 'card') {
      processingFee = Math.round(subtotal * 0.029);
    } else if (selectedPaymentMethod === 'paypal') {
      processingFee = Math.round(subtotal * 0.035);
    }
    
    return { serviceFee, taxes, processingFee };
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const { serviceFee, taxes, processingFee } = calculateFees();
    return subtotal + serviceFee + taxes + processingFee;
  };

  const renderPaymentForm = () => {
    switch (selectedPaymentMethod) {
      case 'mtn-momo': case'airtel-money':
        return (
          <div className="space-y-4">
            <Input
              label="Phone Number"
              type="tel"
              value={paymentDetails?.phoneNumber || ''}
              onChange={(e) => handlePaymentDetailChange('phoneNumber', e?.target?.value)}
              error={errors?.phoneNumber}
              placeholder="+256 700 123 456"
              description={`Enter your ${selectedPaymentMethod === 'mtn-momo' ? 'MTN' : 'Airtel'} registered phone number`}
              required
            />
          </div>
        );
        
      case 'card':
        return (
          <div className="space-y-4">
            <Input
              label="Card Number"
              type="text"
              value={paymentDetails?.cardNumber || ''}
              onChange={(e) => {
                let value = e?.target?.value?.replace(/\s/g, '')?.replace(/(.{4})/g, '$1 ')?.trim();
                handlePaymentDetailChange('cardNumber', value);
              }}
              error={errors?.cardNumber}
              placeholder="1234 5678 9012 3456"
              maxLength={19}
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Expiry Date"
                type="text"
                value={paymentDetails?.expiryDate || ''}
                onChange={(e) => {
                  let value = e?.target?.value?.replace(/\D/g, '');
                  if (value?.length >= 2) {
                    value = value?.substring(0, 2) + '/' + value?.substring(2, 4);
                  }
                  handlePaymentDetailChange('expiryDate', value);
                }}
                error={errors?.expiryDate}
                placeholder="MM/YY"
                maxLength={5}
                required
              />
              
              <Input
                label="CVV"
                type="text"
                value={paymentDetails?.cvv || ''}
                onChange={(e) => handlePaymentDetailChange('cvv', e?.target?.value?.replace(/\D/g, ''))}
                error={errors?.cvv}
                placeholder="123"
                maxLength={4}
                required
              />
            </div>
            <Input
              label="Cardholder Name"
              type="text"
              value={paymentDetails?.cardholderName || ''}
              onChange={(e) => handlePaymentDetailChange('cardholderName', e?.target?.value)}
              error={errors?.cardholderName}
              placeholder="John Doe"
              required
            />
          </div>
        );
        
      case 'paypal':
        return (
          <div className="space-y-4">
            <Input
              label="PayPal Email"
              type="email"
              value={paymentDetails?.email || ''}
              onChange={(e) => handlePaymentDetailChange('email', e?.target?.value)}
              error={errors?.email}
              placeholder="your@email.com"
              description="Enter the email associated with your PayPal account"
              required
            />
          </div>
        );
        
      default:
        return null;
    }
  };

  const fees = calculateFees();
  const total = calculateTotal();

  return (
    <div className="space-y-6">
      {/* Payment Methods */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h4 className="text-lg font-heading font-semibold text-foreground mb-6">
          Choose Payment Method
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {paymentMethods?.map((method) => (
            <button
              key={method?.id}
              onClick={() => handlePaymentMethodSelect(method?.id)}
              className={`p-4 border-2 rounded-xl text-left transition-organic hover:border-primary/50 ${
                selectedPaymentMethod === method?.id
                  ? 'border-primary bg-primary/5' :'border-border hover:bg-muted'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  selectedPaymentMethod === method?.id ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'
                }`}>
                  <Icon name={method?.icon} size={20} />
                </div>
                
                <div className="flex-1">
                  <h5 className="font-medium text-foreground mb-1">
                    {method?.name}
                  </h5>
                  <p className="text-sm text-muted-foreground mb-1">
                    {method?.description}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {method?.fees}
                  </p>
                </div>
                
                {selectedPaymentMethod === method?.id && (
                  <Icon name="CheckCircle" size={20} className="text-primary" />
                )}
              </div>
            </button>
          ))}
        </div>
        
        {errors?.paymentMethod && (
          <p className="text-error text-sm mt-2">{errors?.paymentMethod}</p>
        )}
      </div>
      {/* Payment Details Form */}
      {selectedPaymentMethod && (
        <div className="bg-card border border-border rounded-xl p-6">
          <h4 className="text-lg font-heading font-semibold text-foreground mb-6">
            Payment Details
          </h4>
          
          {renderPaymentForm()}
        </div>
      )}
      {/* Order Summary */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h4 className="text-lg font-heading font-semibold text-foreground mb-6">
          Order Summary
        </h4>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">
              Safari package × {bookingData?.travelers} travelers
            </span>
            <span className="text-foreground font-medium">
              ${calculateSubtotal()?.toLocaleString()}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Service fee</span>
            <span className="text-foreground font-medium">${fees?.serviceFee}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Taxes</span>
            <span className="text-foreground font-medium">${fees?.taxes}</span>
          </div>
          
          {fees?.processingFee > 0 && (
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Processing fee</span>
              <span className="text-foreground font-medium">${fees?.processingFee}</span>
            </div>
          )}
          
          <div className="border-t border-border pt-3">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-foreground">Total</span>
              <span className="text-lg font-semibold text-primary">
                ${total?.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* Terms and Conditions */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="space-y-4">
          <Checkbox
            label="I agree to the Terms and Conditions"
            checked={agreeToTerms}
            onChange={(e) => setAgreeToTerms(e?.target?.checked)}
            error={errors?.terms}
            description="Please read our terms and conditions before proceeding"
          />
          
          <Checkbox
            label="I agree to the Privacy Policy"
            checked={agreeToPrivacy}
            onChange={(e) => setAgreeToPrivacy(e?.target?.checked)}
            error={errors?.privacy}
            description="We respect your privacy and protect your personal data"
          />
        </div>
      </div>
      {/* Security Notice */}
      <div className="bg-success/10 border border-success/20 rounded-xl p-4">
        <div className="flex items-start space-x-3">
          <Icon name="Shield" size={20} className="text-success mt-0.5" />
          <div>
            <h5 className="font-medium text-success mb-1">Secure Payment</h5>
            <p className="text-sm text-success/80">
              Your payment information is encrypted and secure. We never store your payment details.
            </p>
          </div>
        </div>
      </div>
      {errors?.payment && (
        <div className="bg-error/10 border border-error/20 rounded-xl p-4">
          <div className="flex items-start space-x-3">
            <Icon name="AlertCircle" size={20} className="text-error mt-0.5" />
            <p className="text-sm text-error">{errors?.payment}</p>
          </div>
        </div>
      )}
      {/* Navigation Buttons */}
      <div className="flex flex-col md:flex-row gap-4 md:justify-between">
        <Button
          variant="outline"
          onClick={onBack}
          iconName="ArrowLeft"
          iconPosition="left"
          className="w-full md:w-auto"
          disabled={isProcessing}
        >
          Back to Travel Details
        </Button>
        
        <Button
          onClick={handlePayment}
          loading={isProcessing}
          iconName="CreditCard"
          iconPosition="left"
          className="w-full md:w-auto"
          disabled={!selectedPaymentMethod || !agreeToTerms || !agreeToPrivacy}
        >
          {isProcessing ? 'Processing Payment...' : `Pay $${total?.toLocaleString()}`}
        </Button>
      </div>
    </div>
  );
};

export default BookingStepThree;