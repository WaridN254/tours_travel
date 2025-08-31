import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentBookings = () => {
  const [selectedBookings, setSelectedBookings] = useState([]);

  const bookings = [
    {
      id: 'BK001',
      customer: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      tour: 'Serengeti Wildlife Safari',
      date: '2025-09-15',
      duration: '7 days',
      amount: 2850,
      status: 'pending',
      paymentStatus: 'partial',
      createdAt: '2025-08-30'
    },
    {
      id: 'BK002',
      customer: 'Michael Chen',
      email: 'michael.chen@email.com',
      tour: 'Kilimanjaro Base Camp Trek',
      date: '2025-09-22',
      duration: '5 days',
      amount: 1950,
      status: 'confirmed',
      paymentStatus: 'paid',
      createdAt: '2025-08-29'
    },
    {
      id: 'BK003',
      customer: 'Emma Rodriguez',
      email: 'emma.r@email.com',
      tour: 'Masai Mara Game Drive',
      date: '2025-09-08',
      duration: '3 days',
      amount: 1200,
      status: 'confirmed',
      paymentStatus: 'paid',
      createdAt: '2025-08-28'
    },
    {
      id: 'BK004',
      customer: 'David Thompson',
      email: 'david.t@email.com',
      tour: 'Ngorongoro Crater Tour',
      date: '2025-09-12',
      duration: '4 days',
      amount: 1650,
      status: 'pending',
      paymentStatus: 'unpaid',
      createdAt: '2025-08-27'
    },
    {
      id: 'BK005',
      customer: 'Lisa Anderson',
      email: 'lisa.a@email.com',
      tour: 'Uganda Gorilla Trekking',
      date: '2025-09-18',
      duration: '6 days',
      amount: 3200,
      status: 'confirmed',
      paymentStatus: 'paid',
      createdAt: '2025-08-26'
    }
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { color: 'bg-warning/10 text-warning', label: 'Pending' },
      confirmed: { color: 'bg-success/10 text-success', label: 'Confirmed' },
      cancelled: { color: 'bg-error/10 text-error', label: 'Cancelled' }
    };
    
    const config = statusConfig?.[status] || statusConfig?.pending;
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        {config?.label}
      </span>
    );
  };

  const getPaymentBadge = (paymentStatus) => {
    const paymentConfig = {
      paid: { color: 'bg-success/10 text-success', label: 'Paid', icon: 'CheckCircle' },
      partial: { color: 'bg-warning/10 text-warning', label: 'Partial', icon: 'Clock' },
      unpaid: { color: 'bg-error/10 text-error', label: 'Unpaid', icon: 'XCircle' }
    };
    
    const config = paymentConfig?.[paymentStatus] || paymentConfig?.unpaid;
    return (
      <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        <Icon name={config?.icon} size={12} />
        <span>{config?.label}</span>
      </div>
    );
  };

  const handleSelectBooking = (bookingId) => {
    setSelectedBookings(prev => 
      prev?.includes(bookingId) 
        ? prev?.filter(id => id !== bookingId)
        : [...prev, bookingId]
    );
  };

  const handleSelectAll = () => {
    setSelectedBookings(
      selectedBookings?.length === bookings?.length 
        ? [] 
        : bookings?.map(booking => booking?.id)
    );
  };

  const handleBulkAction = (action) => {
    console.log(`Performing ${action} on bookings:`, selectedBookings);
    // Implement bulk action logic here
    setSelectedBookings([]);
  };

  return (
    <div className="bg-card border border-border rounded-xl shadow-organic-sm">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-heading font-semibold text-foreground">
            Recent Bookings
          </h3>
          <div className="flex items-center space-x-2">
            {selectedBookings?.length > 0 && (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">
                  {selectedBookings?.length} selected
                </span>
                <Button variant="outline" size="sm" onClick={() => handleBulkAction('approve')}>
                  Approve
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleBulkAction('reject')}>
                  Reject
                </Button>
              </div>
            )}
            <Button variant="outline" size="sm" iconName="Filter">
              Filter
            </Button>
            <Button variant="outline" size="sm" iconName="Download">
              Export
            </Button>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-4">
                <input
                  type="checkbox"
                  checked={selectedBookings?.length === bookings?.length}
                  onChange={handleSelectAll}
                  className="rounded border-border"
                />
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                Booking ID
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                Customer
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                Tour Package
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                Date & Duration
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                Amount
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                Status
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                Payment
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {bookings?.map((booking) => (
              <tr key={booking?.id} className="border-b border-border hover:bg-muted/30 transition-organic">
                <td className="p-4">
                  <input
                    type="checkbox"
                    checked={selectedBookings?.includes(booking?.id)}
                    onChange={() => handleSelectBooking(booking?.id)}
                    className="rounded border-border"
                  />
                </td>
                <td className="p-4">
                  <span className="text-sm font-medium text-foreground">
                    {booking?.id}
                  </span>
                </td>
                <td className="p-4">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {booking?.customer}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {booking?.email}
                    </p>
                  </div>
                </td>
                <td className="p-4">
                  <p className="text-sm font-medium text-foreground">
                    {booking?.tour}
                  </p>
                </td>
                <td className="p-4">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {new Date(booking.date)?.toLocaleDateString()}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {booking?.duration}
                    </p>
                  </div>
                </td>
                <td className="p-4">
                  <span className="text-sm font-medium text-foreground">
                    ${booking?.amount?.toLocaleString()}
                  </span>
                </td>
                <td className="p-4">
                  {getStatusBadge(booking?.status)}
                </td>
                <td className="p-4">
                  {getPaymentBadge(booking?.paymentStatus)}
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Icon name="Eye" size={14} />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Icon name="Edit" size={14} />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Icon name="MoreHorizontal" size={14} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-border">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {bookings?.length} of 156 bookings
          </p>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" iconName="ChevronLeft">
              Previous
            </Button>
            <Button variant="outline" size="sm" iconName="ChevronRight">
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentBookings;