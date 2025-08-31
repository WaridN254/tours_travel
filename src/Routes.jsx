import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AdminDashboard from './pages/admin-dashboard';
import BookingFlow from './pages/booking-flow';
import LoginPage from './pages/login';
import TourPackageListings from './pages/tour-package-listings';
import DestinationDetail from './pages/destination-detail';
import Homepage from './pages/homepage';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AdminDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/booking-flow" element={<BookingFlow />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/tour-package-listings" element={<TourPackageListings />} />
        <Route path="/destination-detail" element={<DestinationDetail />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
