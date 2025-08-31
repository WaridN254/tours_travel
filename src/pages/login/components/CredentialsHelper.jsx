import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CredentialsHelper = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const mockCredentials = [
    {
      type: 'Customer Account',
      email: 'customer@destinysafari.com',
      password: 'safari123',
      description: 'Access customer dashboard and booking history',
      icon: 'User'
    },
    {
      type: 'Admin Account',
      email: 'admin@destinysafari.com',
      password: 'admin123',
      description: 'Full administrative access to dashboard',
      icon: 'Shield'
    },
    {
      type: 'Agent Account',
      email: 'agent@destinysafari.com',
      password: 'agent123',
      description: 'Tour agent access for booking management',
      icon: 'UserCheck'
    }
  ];

  const copyToClipboard = (text) => {
    navigator.clipboard?.writeText(text);
  };

  return (
    <div className="bg-card rounded-xl border border-border shadow-organic-sm overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted/50 transition-organic"
      >
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center">
            <Icon name="Key" size={16} className="text-warning" />
          </div>
          <div className="text-left">
            <h3 className="text-sm font-medium text-foreground">
              Demo Credentials
            </h3>
            <p className="text-xs text-muted-foreground">
              Click to view test accounts
            </p>
          </div>
        </div>
        <Icon 
          name="ChevronDown" 
          size={16} 
          className={`text-muted-foreground transition-transform ${isExpanded ? 'rotate-180' : ''}`} 
        />
      </button>
      {isExpanded && (
        <div className="px-6 pb-6 space-y-4 border-t border-border bg-muted/20">
          <p className="text-xs text-muted-foreground mt-4">
            Use these credentials to test different user roles:
          </p>
          
          {mockCredentials?.map((cred, index) => (
            <div key={index} className="bg-background rounded-lg p-4 border border-border">
              <div className="flex items-center space-x-2 mb-3">
                <Icon name={cred?.icon} size={16} className="text-primary" />
                <h4 className="text-sm font-medium text-foreground">
                  {cred?.type}
                </h4>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Email:</span>
                  <div className="flex items-center space-x-2">
                    <code className="text-xs bg-muted px-2 py-1 rounded font-mono">
                      {cred?.email}
                    </code>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => copyToClipboard(cred?.email)}
                      className="h-6 w-6"
                    >
                      <Icon name="Copy" size={12} />
                    </Button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Password:</span>
                  <div className="flex items-center space-x-2">
                    <code className="text-xs bg-muted px-2 py-1 rounded font-mono">
                      {cred?.password}
                    </code>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => copyToClipboard(cred?.password)}
                      className="h-6 w-6"
                    >
                      <Icon name="Copy" size={12} />
                    </Button>
                  </div>
                </div>
              </div>
              
              <p className="text-xs text-muted-foreground mt-2">
                {cred?.description}
              </p>
            </div>
          ))}
          
          <div className="bg-warning/10 border border-warning/20 rounded-lg p-3">
            <div className="flex items-start space-x-2">
              <Icon name="AlertTriangle" size={14} className="text-warning mt-0.5" />
              <p className="text-xs text-warning">
                These are demo credentials for testing purposes only. In production, use your actual account credentials.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CredentialsHelper;