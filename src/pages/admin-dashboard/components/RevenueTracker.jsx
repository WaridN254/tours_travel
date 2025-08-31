import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RevenueTracker = () => {
  const [timeRange, setTimeRange] = useState('month');
  const [viewType, setViewType] = useState('line');

  const revenueData = [
    { period: 'Week 1', revenue: 15420, bookings: 12 },
    { period: 'Week 2', revenue: 18750, bookings: 15 },
    { period: 'Week 3', revenue: 22100, bookings: 18 },
    { period: 'Week 4', revenue: 19850, bookings: 16 }
  ];

  const tourTypeData = [
    { name: 'Wildlife Safari', value: 45, revenue: 67500, color: 'var(--color-primary)' },
    { name: 'Mountain Trekking', value: 25, revenue: 37500, color: 'var(--color-success)' },
    { name: 'Cultural Tours', value: 20, revenue: 30000, color: 'var(--color-warning)' },
    { name: 'Adventure Sports', value: 10, revenue: 15000, color: 'var(--color-accent)' }
  ];

  const totalRevenue = revenueData?.reduce((sum, item) => sum + item?.revenue, 0);
  const totalBookings = revenueData?.reduce((sum, item) => sum + item?.bookings, 0);
  const averageBookingValue = totalRevenue / totalBookings;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-organic">
          <p className="text-sm font-medium text-foreground mb-1">{label}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {entry?.name}: ${entry?.value?.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const PieTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-organic">
          <p className="text-sm font-medium text-foreground">{data?.name}</p>
          <p className="text-sm text-muted-foreground">
            {data?.value}% • ${data?.revenue?.toLocaleString()}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Revenue Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-xl p-6 shadow-organic-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">
                Total Revenue
              </p>
              <p className="text-2xl font-heading font-bold text-foreground">
                ${totalRevenue?.toLocaleString()}
              </p>
              <div className="flex items-center space-x-1 mt-2">
                <Icon name="TrendingUp" size={14} className="text-success" />
                <span className="text-sm font-medium text-success">+12.5%</span>
                <span className="text-sm text-muted-foreground">vs last month</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-success/10 text-success rounded-lg flex items-center justify-center">
              <Icon name="DollarSign" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 shadow-organic-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">
                Average Booking Value
              </p>
              <p className="text-2xl font-heading font-bold text-foreground">
                ${Math.round(averageBookingValue)?.toLocaleString()}
              </p>
              <div className="flex items-center space-x-1 mt-2">
                <Icon name="TrendingUp" size={14} className="text-success" />
                <span className="text-sm font-medium text-success">+8.3%</span>
                <span className="text-sm text-muted-foreground">vs last month</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
              <Icon name="TrendingUp" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 shadow-organic-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">
                Conversion Rate
              </p>
              <p className="text-2xl font-heading font-bold text-foreground">
                24.8%
              </p>
              <div className="flex items-center space-x-1 mt-2">
                <Icon name="TrendingDown" size={14} className="text-error" />
                <span className="text-sm font-medium text-error">-2.1%</span>
                <span className="text-sm text-muted-foreground">vs last month</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-warning/10 text-warning rounded-lg flex items-center justify-center">
              <Icon name="Target" size={24} />
            </div>
          </div>
        </div>
      </div>
      {/* Revenue Chart */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-organic-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-heading font-semibold text-foreground">
            Revenue Trends
          </h3>
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1 bg-muted rounded-lg p-1">
              <button
                onClick={() => setTimeRange('week')}
                className={`px-3 py-1 text-sm rounded-md transition-organic ${
                  timeRange === 'week' ? 'bg-background text-foreground' : 'text-muted-foreground'
                }`}
              >
                Week
              </button>
              <button
                onClick={() => setTimeRange('month')}
                className={`px-3 py-1 text-sm rounded-md transition-organic ${
                  timeRange === 'month' ? 'bg-background text-foreground' : 'text-muted-foreground'
                }`}
              >
                Month
              </button>
              <button
                onClick={() => setTimeRange('year')}
                className={`px-3 py-1 text-sm rounded-md transition-organic ${
                  timeRange === 'year' ? 'bg-background text-foreground' : 'text-muted-foreground'
                }`}
              >
                Year
              </button>
            </div>
            <Button variant="outline" size="sm" iconName="Download">
              Export
            </Button>
          </div>
        </div>

        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <LineChart data={revenueData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="period" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="var(--color-primary)" 
                strokeWidth={3}
                dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
                name="Revenue"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Tour Type Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-xl p-6 shadow-organic-sm">
          <h3 className="text-lg font-heading font-semibold text-foreground mb-6">
            Revenue by Tour Type
          </h3>
          <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={tourTypeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {tourTypeData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip content={<PieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 shadow-organic-sm">
          <h3 className="text-lg font-heading font-semibold text-foreground mb-6">
            Tour Type Performance
          </h3>
          <div className="space-y-4">
            {tourTypeData?.map((tour, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: tour?.color }}
                  />
                  <span className="text-sm font-medium text-foreground">
                    {tour?.name}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">
                    ${tour?.revenue?.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {tour?.value}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RevenueTracker;