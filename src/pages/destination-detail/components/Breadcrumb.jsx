import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const Breadcrumb = ({ destination }) => {
  const breadcrumbItems = [
    { label: 'Home', path: '/homepage', icon: 'Home' },
    { label: 'Destinations', path: '/tour-package-listings', icon: 'MapPin' },
    { label: destination?.name, path: '/destination-detail', icon: null, current: true }
  ];

  return (
    <div className="bg-background border-b border-border py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center space-x-2 text-sm">
          {breadcrumbItems?.map((item, index) => (
            <React.Fragment key={index}>
              {index > 0 && (
                <Icon name="ChevronRight" size={14} className="text-muted-foreground" />
              )}
              
              {item?.current ? (
                <span className="flex items-center space-x-1 text-foreground font-medium">
                  {item?.icon && <Icon name={item?.icon} size={14} />}
                  <span>{item?.label}</span>
                </span>
              ) : (
                <Link
                  to={item?.path}
                  className="flex items-center space-x-1 text-muted-foreground hover:text-primary transition-organic"
                >
                  {item?.icon && <Icon name={item?.icon} size={14} />}
                  <span>{item?.label}</span>
                </Link>
              )}
            </React.Fragment>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Breadcrumb;