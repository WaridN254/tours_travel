import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationCenter = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'booking',
      title: 'New Booking Request',
      message: 'Sarah Johnson requested Serengeti Safari for Sept 15',
      timestamp: '2 minutes ago',
      priority: 'high',
      read: false,
      action: 'Review Booking'
    },
    {
      id: 2,
      type: 'payment',
      title: 'Payment Received',
      message: 'Michael Chen completed payment for Kilimanjaro Trek',
      timestamp: '15 minutes ago',
      priority: 'medium',
      read: false,
      action: 'Confirm Booking'
    },
    {
      id: 3,
      type: 'support',
      title: 'Customer Inquiry',
      message: 'Emma Rodriguez asked about group discounts',
      timestamp: '1 hour ago',
      priority: 'medium',
      read: true,
      action: 'Reply'
    },
    {
      id: 4,
      type: 'system',
      title: 'System Update',
      message: 'Payment gateway maintenance scheduled for tonight',
      timestamp: '2 hours ago',
      priority: 'low',
      read: true,
      action: 'View Details'
    },
    {
      id: 5,
      type: 'booking',
      title: 'Booking Cancelled',
      message: 'David Thompson cancelled Ngorongoro tour',
      timestamp: '3 hours ago',
      priority: 'medium',
      read: false,
      action: 'Process Refund'
    }
  ]);

  const getNotificationIcon = (type) => {
    const icons = {
      booking: 'Calendar',
      payment: 'CreditCard',
      support: 'MessageCircle',
      system: 'Settings'
    };
    return icons?.[type] || 'Bell';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'bg-error/10 text-error border-error/20',
      medium: 'bg-warning/10 text-warning border-warning/20',
      low: 'bg-success/10 text-success border-success/20'
    };
    return colors?.[priority] || colors?.medium;
  };

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev?.map(notification =>
        notification?.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev?.map(notification => ({ ...notification, read: true }))
    );
  };

  const unreadCount = notifications?.filter(n => !n?.read)?.length;

  return (
    <div className="bg-card border border-border rounded-xl shadow-organic-sm">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-heading font-semibold text-foreground">
              Notifications
            </h3>
            {unreadCount > 0 && (
              <span className="px-2 py-0.5 bg-primary text-primary-foreground rounded-full text-xs font-medium">
                {unreadCount}
              </span>
            )}
          </div>
          <div className="flex items-center space-x-2">
            {unreadCount > 0 && (
              <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                Mark all read
              </Button>
            )}
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Icon name="Settings" size={16} />
            </Button>
          </div>
        </div>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {notifications?.length === 0 ? (
          <div className="p-8 text-center">
            <Icon name="Bell" size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No notifications</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {notifications?.map((notification) => (
              <div
                key={notification?.id}
                className={`p-4 hover:bg-muted/30 transition-organic ${
                  !notification?.read ? 'bg-primary/5' : ''
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${getPriorityColor(notification?.priority)}`}>
                    <Icon name={getNotificationIcon(notification?.type)} size={16} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className={`text-sm font-medium ${!notification?.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {notification?.title}
                      </h4>
                      {!notification?.read && (
                        <div className="w-2 h-2 bg-primary rounded-full" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {notification?.message}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {notification?.timestamp}
                      </span>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-xs h-6 px-2"
                          onClick={() => console.log(`Action: ${notification?.action}`)}
                        >
                          {notification?.action}
                        </Button>
                        {!notification?.read && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => markAsRead(notification?.id)}
                          >
                            <Icon name="Check" size={12} />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="p-4 border-t border-border">
        <Button variant="outline" fullWidth iconName="Bell" iconPosition="left">
          View All Notifications
        </Button>
      </div>
    </div>
  );
};

export default NotificationCenter;