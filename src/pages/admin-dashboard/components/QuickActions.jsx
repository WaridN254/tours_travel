import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActions = () => {
  const actions = [
    {
      id: 'new-tour',
      title: 'Add New Tour',
      description: 'Create a new safari package',
      icon: 'Plus',
      color: 'primary',
      action: () => console.log('Add new tour')
    },
    {
      id: 'pending-bookings',
      title: 'Review Bookings',
      description: '12 bookings awaiting approval',
      icon: 'Clock',
      color: 'warning',
      badge: '12',
      action: () => console.log('Review bookings')
    },
    {
      id: 'payment-issues',
      title: 'Payment Issues',
      description: '3 payments need attention',
      icon: 'AlertTriangle',
      color: 'error',
      badge: '3',
      action: () => console.log('Handle payments')
    },
    {
      id: 'customer-support',
      title: 'Customer Support',
      description: '8 new messages',
      icon: 'MessageCircle',
      color: 'success',
      badge: '8',
      action: () => console.log('Customer support')
    },
    {
      id: 'reports',
      title: 'Generate Report',
      description: 'Monthly performance report',
      icon: 'FileBarChart',
      color: 'primary',
      action: () => console.log('Generate report')
    },
    {
      id: 'promotions',
      title: 'Create Promotion',
      description: 'Set up seasonal discounts',
      icon: 'Tag',
      color: 'success',
      action: () => console.log('Create promotion')
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      primary: 'bg-primary/10 text-primary border-primary/20',
      success: 'bg-success/10 text-success border-success/20',
      warning: 'bg-warning/10 text-warning border-warning/20',
      error: 'bg-error/10 text-error border-error/20'
    };
    return colors?.[color] || colors?.primary;
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-organic-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-heading font-semibold text-foreground">
          Quick Actions
        </h3>
        <Button variant="ghost" size="sm" iconName="Settings">
          Customize
        </Button>
      </div>
      <div className="space-y-4">
        {actions?.map((action) => (
          <div
            key={action?.id}
            onClick={action?.action}
            className="flex items-center space-x-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-organic cursor-pointer group"
          >
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center border ${getColorClasses(action?.color)}`}>
              <Icon name={action?.icon} size={20} />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <h4 className="text-sm font-medium text-foreground group-hover:text-primary transition-organic">
                  {action?.title}
                </h4>
                {action?.badge && (
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getColorClasses(action?.color)}`}>
                    {action?.badge}
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {action?.description}
              </p>
            </div>
            
            <Icon 
              name="ChevronRight" 
              size={16} 
              className="text-muted-foreground group-hover:text-primary transition-organic" 
            />
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <Button variant="outline" fullWidth iconName="ExternalLink" iconPosition="right">
          View All Actions
        </Button>
      </div>
    </div>
  );
};

export default QuickActions;