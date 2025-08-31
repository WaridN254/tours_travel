import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import LoginForm from './components/LoginForm';
import TrustSignals from './components/TrustSignals';
import SafariBackground from './components/SafariBackground';
import CredentialsHelper from './components/CredentialsHelper';

const LoginPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already logged in
    const userSession = localStorage.getItem('userSession');
    if (userSession) {
      const session = JSON.parse(userSession);
      if (session?.email?.includes('admin')) {
        navigate('/admin-dashboard');
      } else {
        navigate('/homepage');
      }
    }
  }, [navigate]);

  return (
    <>
      <Helmet>
        <title>Sign In - Destiny Safari Tours</title>
        <meta name="description" content="Sign in to your Destiny Safari Tours account to access exclusive safari packages, booking history, and personalized travel experiences." />
        <meta name="keywords" content="safari login, travel account, booking access, safari tours sign in" />
      </Helmet>
      <div className="min-h-screen bg-background relative">
        {/* Background Elements */}
        <SafariBackground />
        
        {/* Header */}
        <header className="relative z-10 bg-background/80 backdrop-blur-sm border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <Link 
                to="/homepage" 
                className="flex items-center space-x-2 hover:opacity-80 transition-organic"
              >
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <Icon name="Compass" size={24} color="white" />
                </div>
                <div>
                  <h1 className="text-xl font-heading font-semibold text-foreground">
                    Destiny Safari
                  </h1>
                  <p className="text-xs font-caption text-text-secondary -mt-1">
                    Tours
                  </p>
                </div>
              </Link>

              {/* Back Navigation */}
              <Button
                variant="ghost"
                iconName="ArrowLeft"
                iconPosition="left"
                onClick={() => navigate(-1)}
              >
                Back
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="relative z-10 py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Left Column - Login Form */}
              <div className="space-y-8">
                <LoginForm />
                
                {/* Demo Credentials Helper */}
                <div className="lg:hidden">
                  <CredentialsHelper />
                </div>
              </div>

              {/* Right Column - Trust Signals & Benefits */}
              <div className="space-y-8">
                <TrustSignals />
                
                {/* Demo Credentials Helper - Desktop */}
                <div className="hidden lg:block">
                  <CredentialsHelper />
                </div>

                {/* Additional Info */}
                <div className="bg-card rounded-xl p-6 border border-border shadow-organic-sm">
                  <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                    Why Choose Destiny Safari?
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon name="MapPin" size={16} className="text-primary" />
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-foreground mb-1">
                          Authentic Experiences
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Discover the real Africa with our locally-guided safari adventures across Kenya, Tanzania, and Uganda.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon name="Shield" size={16} className="text-success" />
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-foreground mb-1">
                          Safety First
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Your safety is our priority with experienced guides, quality equipment, and comprehensive insurance coverage.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon name="Heart" size={16} className="text-accent" />
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-foreground mb-1">
                          Conservation Impact
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Every booking contributes to wildlife conservation and local community development programs.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Support */}
                <div className="bg-muted/30 rounded-xl p-6 border border-border">
                  <div className="text-center">
                    <Icon name="Headphones" size={24} className="text-primary mx-auto mb-3" />
                    <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                      Need Help?
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Our safari experts are available 24/7 to assist you with your booking or account questions.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <Button variant="outline" iconName="Phone" iconPosition="left">
                        Call Support
                      </Button>
                      <Button variant="outline" iconName="MessageCircle" iconPosition="left">
                        Live Chat
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="relative z-10 bg-card border-t border-border mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-4 mb-4 md:mb-0">
                <p className="text-sm text-muted-foreground">
                  © {new Date()?.getFullYear()} Destiny Safari Tours. All rights reserved.
                </p>
              </div>
              
              <div className="flex items-center space-x-6">
                <Link 
                  to="/privacy" 
                  className="text-sm text-muted-foreground hover:text-primary transition-organic"
                >
                  Privacy Policy
                </Link>
                <Link 
                  to="/terms" 
                  className="text-sm text-muted-foreground hover:text-primary transition-organic"
                >
                  Terms of Service
                </Link>
                <Link 
                  to="/support" 
                  className="text-sm text-muted-foreground hover:text-primary transition-organic"
                >
                  Support
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default LoginPage;