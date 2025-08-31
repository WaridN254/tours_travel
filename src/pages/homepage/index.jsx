import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import SearchSection from './components/SearchSection';
import FeaturedDestinations from './components/FeaturedDestinations';
import PopularPackages from './components/PopularPackages';
import TestimonialsSection from './components/TestimonialsSection';
import BlogPreviewSection from './components/BlogPreviewSection';
import TrustSignalsSection from './components/TrustSignalsSection';
import CTASection from './components/CTASection';

const Homepage = () => {
  return (
    <>
      <Helmet>
        <title>Destiny Safari Tours - Authentic African Safari Adventures</title>
        <meta name="description" content="Discover Africa's wild beauty with expert-guided safari tours. Experience the Big Five, Great Migration, and authentic cultural encounters in Kenya, Tanzania, and Uganda." />
        <meta name="keywords" content="African safari, wildlife tours, Kenya safari, Tanzania tours, Uganda gorilla trekking, Big Five, Great Migration, safari packages" />
        <meta property="og:title" content="Destiny Safari Tours - Authentic African Safari Adventures" />
        <meta property="og:description" content="Embark on unforgettable safari adventures through East Africa's most spectacular wildlife destinations with expert guides and luxury accommodations." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" />
        <meta property="og:url" content="https://destinysafari.com/homepage" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://destinysafari.com/homepage" />
      </Helmet>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <main>
          {/* Hero Section with 3D Globe */}
          <HeroSection />

          {/* Search Integration */}
          <SearchSection />

          {/* Featured Destinations */}
          <FeaturedDestinations />

          {/* Popular Packages */}
          <PopularPackages />

          {/* Customer Testimonials */}
          <TestimonialsSection />

          {/* Blog Preview */}
          <BlogPreviewSection />

          {/* Trust Signals */}
          <TrustSignalsSection />

          {/* Call to Action */}
          <CTASection />
        </main>

        {/* Footer */}
        <footer className="bg-secondary text-secondary-foreground py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Company Info */}
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">DS</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-bold">Destiny Safari Tours</h3>
                    <p className="text-sm opacity-80">Authentic African Adventures</p>
                  </div>
                </div>
                <p className="text-sm opacity-80 mb-4 max-w-md">
                  Creating unforgettable safari experiences across East Africa with expert guides, luxury accommodations, and a commitment to wildlife conservation.
                </p>
                <div className="flex space-x-4">
                  <a href="#" className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center hover:bg-primary/30 transition-organic">
                    <span className="text-xs">f</span>
                  </a>
                  <a href="#" className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center hover:bg-primary/30 transition-organic">
                    <span className="text-xs">t</span>
                  </a>
                  <a href="#" className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center hover:bg-primary/30 transition-organic">
                    <span className="text-xs">i</span>
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="text-lg font-heading font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="/tour-package-listings" className="opacity-80 hover:opacity-100 transition-organic">Safari Packages</a></li>
                  <li><a href="/destination-detail" className="opacity-80 hover:opacity-100 transition-organic">Destinations</a></li>
                  <li><a href="/booking-flow" className="opacity-80 hover:opacity-100 transition-organic">Book Now</a></li>
                  <li><a href="#" className="opacity-80 hover:opacity-100 transition-organic">About Us</a></li>
                  <li><a href="#" className="opacity-80 hover:opacity-100 transition-organic">Contact</a></li>
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h4 className="text-lg font-heading font-semibold mb-4">Contact</h4>
                <ul className="space-y-2 text-sm opacity-80">
                  <li>+254 700 123 456</li>
                  <li>info@destinysafari.com</li>
                  <li>Nairobi, Kenya</li>
                  <li>24/7 Support Available</li>
                </ul>
              </div>
            </div>

            <div className="border-t border-secondary-foreground/20 mt-8 pt-8 text-center">
              <p className="text-sm opacity-80">
                © {new Date()?.getFullYear()} Destiny Safari Tours. All rights reserved. | Privacy Policy | Terms of Service
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Homepage;