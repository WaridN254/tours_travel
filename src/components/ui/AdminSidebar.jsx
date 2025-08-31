import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const AdminSidebar = ({ isCollapsed = false, onToggleCollapse }) => {
  const [expandedGroups, setExpandedGroups] = useState(['dashboard']);
  const location = useLocation();

  const navigationGroups = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      items: [
        { label: 'Overview', path: '/admin-dashboard', icon: 'BarChart3' },
        { label: 'Analytics', path: '/admin-dashboard/analytics', icon: 'TrendingUp' },
      ]
    },
    {
      id: 'bookings',
      label: 'Booking Management',
      items: [
        { label: 'All Bookings', path: '/admin-dashboard/bookings', icon: 'Calendar' },
        { label: 'Pending Requests', path: '/admin-dashboard/bookings/pending', icon: 'Clock' },
        { label: 'Confirmed Tours', path: '/admin-dashboard/bookings/confirmed', icon: 'CheckCircle' },
        { label: 'Cancellations', path: '/admin-dashboard/bookings/cancelled', icon: 'XCircle' },
      ]
    },
    {
      id: 'tours',
      label: 'Tour Management',
      items: [
        { label: 'All Tours', path: '/admin-dashboard/tours', icon: 'MapPin' },
        { label: 'Add New Tour', path: '/admin-dashboard/tours/new', icon: 'Plus' },
        { label: 'Destinations', path: '/admin-dashboard/destinations', icon: 'Globe' },
        { label: 'Pricing', path: '/admin-dashboard/pricing', icon: 'DollarSign' },
      ]
    },
    {
      id: 'customers',
      label: 'Customer Management',
      items: [
        { label: 'All Customers', path: '/admin-dashboard/customers', icon: 'Users' },
        { label: 'Reviews', path: '/admin-dashboard/reviews', icon: 'Star' },
        { label: 'Support Tickets', path: '/admin-dashboard/support', icon: 'MessageCircle' },
      ]
    },
    {
      id: 'content',
      label: 'Content Management',
      items: [
        { label: 'Gallery', path: '/admin-dashboard/gallery', icon: 'Image' },
        { label: 'Blog Posts', path: '/admin-dashboard/blog', icon: 'FileText' },
        { label: 'Testimonials', path: '/admin-dashboard/testimonials', icon: 'Quote' },
      ]
    },
    {
      id: 'settings',
      label: 'Settings',
      items: [
        { label: 'General Settings', path: '/admin-dashboard/settings', icon: 'Settings' },
        { label: 'User Management', path: '/admin-dashboard/users', icon: 'UserCog' },
        { label: 'Reports', path: '/admin-dashboard/reports', icon: 'FileBarChart' },
      ]
    }
  ];

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const isGroupActive = (group) => {
    return group?.items?.some(item => isActivePath(item?.path));
  };

  const toggleGroup = (groupId) => {
    if (isCollapsed) return;
    
    setExpandedGroups(prev => 
      prev?.includes(groupId) 
        ? prev?.filter(id => id !== groupId)
        : [...prev, groupId]
    );
  };

  const isGroupExpanded = (groupId) => {
    return expandedGroups?.includes(groupId);
  };

  return (
    <aside 
      className={`fixed left-0 top-0 h-full bg-card border-r border-border z-40 transition-organic ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          {!isCollapsed && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Compass" size={16} color="white" />
              </div>
              <div>
                <h2 className="text-sm font-heading font-semibold text-foreground">
                  Admin Panel
                </h2>
              </div>
            </div>
          )}
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleCollapse}
            className="h-8 w-8"
          >
            <Icon name={isCollapsed ? 'ChevronRight' : 'ChevronLeft'} size={16} />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          <div className="space-y-2">
            {navigationGroups?.map((group) => {
              const groupActive = isGroupActive(group);
              const groupExpanded = isGroupExpanded(group?.id);
              
              return (
                <div key={group?.id} className="px-2">
                  {/* Group Header */}
                  <button
                    onClick={() => toggleGroup(group?.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-organic hover:bg-muted ${
                      groupActive ? 'text-primary' : 'text-foreground'
                    } ${isCollapsed ? 'justify-center' : ''}`}
                    title={isCollapsed ? group?.label : ''}
                  >
                    <div className="flex items-center space-x-2">
                      <Icon 
                        name={group?.items?.[0]?.icon || 'Folder'} 
                        size={16} 
                        className={groupActive ? 'text-primary' : 'text-muted-foreground'}
                      />
                      {!isCollapsed && <span>{group?.label}</span>}
                    </div>
                    {!isCollapsed && (
                      <Icon 
                        name="ChevronDown" 
                        size={14} 
                        className={`transition-transform ${groupExpanded ? 'rotate-180' : ''}`}
                      />
                    )}
                  </button>
                  {/* Group Items */}
                  {(groupExpanded || isCollapsed) && (
                    <div className={`mt-1 space-y-1 ${isCollapsed ? '' : 'ml-4'}`}>
                      {group?.items?.map((item) => (
                        <Link
                          key={item?.path}
                          to={item?.path}
                          className={`flex items-center space-x-2 px-3 py-2 text-sm rounded-lg transition-organic hover:bg-muted ${
                            isActivePath(item?.path)
                              ? 'bg-primary/10 text-primary' :'text-muted-foreground hover:text-foreground'
                          } ${isCollapsed ? 'justify-center' : ''}`}
                          title={isCollapsed ? item?.label : ''}
                        >
                          <Icon name={item?.icon} size={16} />
                          {!isCollapsed && <span>{item?.label}</span>}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border">
          <div className={`flex items-center space-x-2 ${isCollapsed ? 'justify-center' : ''}`}>
            <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
              <Icon name="User" size={16} className="text-muted-foreground" />
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  Admin User
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  admin@destinysafari.com
                </p>
              </div>
            )}
          </div>
          
          {!isCollapsed && (
            <div className="mt-3 space-y-1">
              <Button variant="ghost" size="sm" fullWidth iconName="Settings" iconPosition="left">
                Settings
              </Button>
              <Button variant="ghost" size="sm" fullWidth iconName="LogOut" iconPosition="left">
                Sign Out
              </Button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;