import React, { useState } from 'react';

import Header from '../../components/ui/Header';
import AdminSidebar from '../../components/ui/AdminSidebar';
import StatsCard from './components/StatsCard';
import BookingChart from './components/BookingChart';
import RecentBookings from './components/RecentBookings';
import QuickActions from './components/QuickActions';
import NotificationCenter from './components/NotificationCenter';
import RevenueTracker from './components/RevenueTracker';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const AdminDashboard = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const handleToggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const statsData = [
    {
      title: 'Total Bookings',
      value: '1,247',
      change: '+12.5%',
      changeType: 'increase',
      icon: 'Calendar',
      color: 'primary'
    },
    {
      title: 'Revenue This Month',
      value: '$89,420',
      change: '+8.3%',
      changeType: 'increase',
      icon: 'DollarSign',
      color: 'success'
    },
    {
      title: 'Active Tours',
      value: '34',
      change: '+2',
      changeType: 'increase',
      icon: 'MapPin',
      color: 'warning'
    },
    {
      title: 'Customer Satisfaction',
      value: '4.8/5',
      change: '+0.2',
      changeType: 'increase',
      icon: 'Star',
      color: 'success'
    }
  ];

  const tabItems = [
    { id: 'overview', label: 'Overview', icon: 'BarChart3' },
    { id: 'bookings', label: 'Bookings', icon: 'Calendar' },
    { id: 'revenue', label: 'Revenue', icon: 'DollarSign' },
    { id: 'analytics', label: 'Analytics', icon: 'TrendingUp' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <AdminSidebar 
        isCollapsed={sidebarCollapsed} 
        onToggleCollapse={handleToggleSidebar} 
      />
      <main className={`transition-organic ${sidebarCollapsed ? 'ml-16' : 'ml-64'} pt-16`}>
        <div className="p-6">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-heading font-bold text-foreground">
                  Admin Dashboard
                </h1>
                <p className="text-muted-foreground mt-2">
                  Welcome back! Here's what's happening with your safari tours today.
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <Button variant="outline" iconName="Download" iconPosition="left">
                  Export Report
                </Button>
                <Button variant="default" iconName="Plus" iconPosition="left">
                  Add New Tour
                </Button>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="mb-8">
            <div className="border-b border-border">
              <nav className="flex space-x-8">
                {tabItems?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-organic ${
                      activeTab === tab?.id
                        ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                    }`}
                  >
                    <Icon name={tab?.icon} size={16} />
                    <span>{tab?.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statsData?.map((stat, index) => (
                  <StatsCard
                    key={index}
                    title={stat?.title}
                    value={stat?.value}
                    change={stat?.change}
                    changeType={stat?.changeType}
                    icon={stat?.icon}
                    color={stat?.color}
                  />
                ))}
              </div>

              {/* Main Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-8 gap-6">
                {/* Primary Dashboard Content */}
                <div className="lg:col-span-5 space-y-6">
                  <BookingChart 
                    type="bar" 
                    title="Monthly Booking Trends" 
                    height={350}
                    data={[]} // Add missing required prop
                  />
                  <RecentBookings />
                </div>

                {/* Secondary Panel */}
                <div className="lg:col-span-3 space-y-6">
                  <QuickActions />
                  <NotificationCenter />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-xl p-6 shadow-organic-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-heading font-semibold text-foreground">
                    Booking Management
                  </h2>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" iconName="Filter">
                      Filter
                    </Button>
                    <Button variant="outline" size="sm" iconName="Search">
                      Search
                    </Button>
                  </div>
                </div>
                <RecentBookings />
              </div>
            </div>
          )}

          {activeTab === 'revenue' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-heading font-semibold text-foreground">
                  Revenue Analytics
                </h2>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" iconName="Calendar">
                    Date Range
                  </Button>
                  <Button variant="outline" size="sm" iconName="Download">
                    Export Data
                  </Button>
                </div>
              </div>
              <RevenueTracker />
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-heading font-semibold text-foreground">
                  Business Analytics
                </h2>
                <Button variant="outline" size="sm" iconName="RefreshCw">
                  Refresh Data
                </Button>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <BookingChart 
                  type="line" 
                  title="Revenue Trends" 
                  height={300}
                  data={[]} // Add missing required prop
                />
                <BookingChart 
                  type="bar" 
                  title="Booking Volume" 
                  height={300}
                  data={[]} // Add missing required prop
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-card border border-border rounded-xl p-6 shadow-organic-sm">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                      <Icon name="Users" size={20} />
                    </div>
                    <h3 className="text-lg font-heading font-semibold text-foreground">
                      Customer Insights
                    </h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">New Customers</span>
                      <span className="text-sm font-medium text-foreground">156</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Returning Customers</span>
                      <span className="text-sm font-medium text-foreground">89</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Customer Retention</span>
                      <span className="text-sm font-medium text-success">73%</span>
                    </div>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-xl p-6 shadow-organic-sm">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-success/10 text-success rounded-lg flex items-center justify-center">
                      <Icon name="MapPin" size={20} />
                    </div>
                    <h3 className="text-lg font-heading font-semibold text-foreground">
                      Popular Destinations
                    </h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Serengeti</span>
                      <span className="text-sm font-medium text-foreground">34%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Masai Mara</span>
                      <span className="text-sm font-medium text-foreground">28%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Kilimanjaro</span>
                      <span className="text-sm font-medium text-foreground">22%</span>
                    </div>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-xl p-6 shadow-organic-sm">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-warning/10 text-warning rounded-lg flex items-center justify-center">
                      <Icon name="Clock" size={20} />
                    </div>
                    <h3 className="text-lg font-heading font-semibold text-foreground">
                      Booking Patterns
                    </h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Peak Season</span>
                      <span className="text-sm font-medium text-foreground">Jun-Aug</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Avg. Booking Lead</span>
                      <span className="text-sm font-medium text-foreground">45 days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Cancellation Rate</span>
                      <span className="text-sm font-medium text-error">8.2%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;