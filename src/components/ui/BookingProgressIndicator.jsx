import React from 'react';
import Icon from '../AppIcon';

const BookingProgressIndicator = ({ currentStep = 1, totalSteps = 4 }) => {
  const steps = [
    { id: 1, label: 'Select Tour', icon: 'MapPin' },
    { id: 2, label: 'Choose Dates', icon: 'Calendar' },
    { id: 3, label: 'Guest Details', icon: 'Users' },
    { id: 4, label: 'Payment', icon: 'CreditCard' },
  ];

  const getStepStatus = (stepId) => {
    if (stepId < currentStep) return 'completed';
    if (stepId === currentStep) return 'current';
    return 'upcoming';
  };

  const getStepClasses = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-success text-success-foreground border-success';
      case 'current':
        return 'bg-primary text-primary-foreground border-primary';
      case 'upcoming':
        return 'bg-muted text-muted-foreground border-border';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getConnectorClasses = (stepId) => {
    return stepId < currentStep ? 'bg-success' : 'bg-border';
  };

  return (
    <div className="w-full bg-background border-b border-border py-6">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop Progress Indicator */}
        <div className="hidden md:flex items-center justify-between">
          {steps?.map((step, index) => {
            const status = getStepStatus(step?.id);
            const isLast = index === steps?.length - 1;
            
            return (
              <div key={step?.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-organic ${getStepClasses(status)}`}
                  >
                    {status === 'completed' ? (
                      <Icon name="Check" size={20} />
                    ) : (
                      <Icon name={step?.icon} size={20} />
                    )}
                  </div>
                  <div className="mt-2 text-center">
                    <p className={`text-sm font-medium ${
                      status === 'current' ? 'text-primary' : 
                      status === 'completed' ? 'text-success' : 'text-muted-foreground'
                    }`}>
                      {step?.label}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Step {step?.id} of {totalSteps}
                    </p>
                  </div>
                </div>
                {!isLast && (
                  <div className="flex-1 mx-4">
                    <div className="h-0.5 bg-border relative">
                      <div 
                        className={`h-full transition-organic duration-500 ${getConnectorClasses(step?.id)}`}
                        style={{ width: status === 'completed' ? '100%' : '0%' }}
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile Progress Indicator */}
        <div className="md:hidden">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-heading font-semibold text-foreground">
              Booking Progress
            </h3>
            <span className="text-sm font-medium text-muted-foreground">
              {currentStep} of {totalSteps}
            </span>
          </div>
          
          <div className="space-y-3">
            {steps?.map((step) => {
              const status = getStepStatus(step?.id);
              
              return (
                <div key={step?.id} className="flex items-center space-x-3">
                  <div
                    className={`w-8 h-8 rounded-full border flex items-center justify-center transition-organic ${getStepClasses(status)}`}
                  >
                    {status === 'completed' ? (
                      <Icon name="Check" size={14} />
                    ) : (
                      <Icon name={step?.icon} size={14} />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${
                      status === 'current' ? 'text-primary' : 
                      status === 'completed' ? 'text-success' : 'text-muted-foreground'
                    }`}>
                      {step?.label}
                    </p>
                  </div>
                  {status === 'current' && (
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  )}
                </div>
              );
            })}
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4">
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary transition-organic duration-500"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingProgressIndicator;