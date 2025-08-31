import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SocialSharing = ({ destination }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const currentUrl = window.location?.href;
  const shareTitle = `Check out ${destination?.name} - Amazing Safari Experience`;
  const shareDescription = `Discover the incredible wildlife and breathtaking landscapes of ${destination?.name}. Book your safari adventure today!`;

  const socialPlatforms = [
    {
      name: 'Facebook',
      icon: 'Facebook',
      color: 'text-blue-600',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}&quote=${encodeURIComponent(shareTitle)}`
    },
    {
      name: 'Twitter',
      icon: 'Twitter',
      color: 'text-blue-400',
      url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(shareTitle)}&hashtags=safari,travel,wildlife`
    },
    {
      name: 'LinkedIn',
      icon: 'Linkedin',
      color: 'text-blue-700',
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`
    },
    {
      name: 'WhatsApp',
      icon: 'MessageCircle',
      color: 'text-green-600',
      url: `https://wa.me/?text=${encodeURIComponent(`${shareTitle} ${currentUrl}`)}`
    },
    {
      name: 'Email',
      icon: 'Mail',
      color: 'text-gray-600',
      url: `mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(`${shareDescription}\n\n${currentUrl}`)}`
    }
  ];

  const handleShare = (platform) => {
    if (platform?.name === 'Email') {
      window.location.href = platform?.url;
    } else {
      window.open(platform?.url, '_blank', 'width=600,height=400');
    }
    setIsOpen(false);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard?.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = currentUrl;
      document.body?.appendChild(textArea);
      textArea?.select();
      document.execCommand('copy');
      document.body?.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareDescription,
          url: currentUrl
        });
        setIsOpen(false);
      } catch (err) {
        // User cancelled or error occurred
        console.log('Share cancelled');
      }
    }
  };

  return (
    <div className="relative">
      {/* Share Button */}
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        iconName="Share"
        iconPosition="left"
        className="relative"
      >
        Share Experience
      </Button>
      {/* Share Dropdown */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Share Menu */}
          <div className="absolute top-full right-0 mt-2 w-72 bg-card border border-border rounded-lg shadow-organic-lg z-50">
            <div className="p-4">
              <h3 className="font-heading font-semibold text-foreground mb-3">
                Share this destination
              </h3>
              
              {/* Social Platforms */}
              <div className="space-y-2 mb-4">
                {socialPlatforms?.map((platform) => (
                  <button
                    key={platform?.name}
                    onClick={() => handleShare(platform)}
                    className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-muted transition-organic text-left"
                  >
                    <div className={`w-8 h-8 rounded-lg bg-muted flex items-center justify-center ${platform?.color}`}>
                      <Icon name={platform?.icon} size={16} />
                    </div>
                    <span className="text-foreground font-medium">
                      Share on {platform?.name}
                    </span>
                  </button>
                ))}
              </div>

              {/* Native Share (Mobile) */}
              {navigator.share && (
                <button
                  onClick={handleNativeShare}
                  className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-muted transition-organic text-left mb-4"
                >
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-primary">
                    <Icon name="Share2" size={16} />
                  </div>
                  <span className="text-foreground font-medium">
                    More sharing options
                  </span>
                </button>
              )}

              {/* Copy Link */}
              <div className="border-t border-border pt-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={currentUrl}
                    readOnly
                    className="flex-1 px-3 py-2 bg-background border border-border rounded-lg text-sm text-muted-foreground"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCopyLink}
                    className={copied ? 'bg-success/10 text-success border-success' : ''}
                  >
                    {copied ? (
                      <>
                        <Icon name="Check" size={14} className="mr-1" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Icon name="Copy" size={14} className="mr-1" />
                        Copy
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* QR Code Option */}
              <div className="mt-4 pt-4 border-t border-border">
                <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-muted transition-organic text-left">
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-foreground">
                    <Icon name="QrCode" size={16} />
                  </div>
                  <span className="text-foreground font-medium">
                    Generate QR Code
                  </span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default SocialSharing;