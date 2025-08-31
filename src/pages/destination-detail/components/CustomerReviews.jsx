import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const CustomerReviews = ({ destination }) => {
  const [selectedRating, setSelectedRating] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [expandedReview, setExpandedReview] = useState(null);

  const reviews = [
    {
      id: 1,
      customerName: "Sarah Johnson",
      customerAvatar: "https://randomuser.me/api/portraits/women/32.jpg",
      location: "New York, USA",
      rating: 5,
      date: "2024-08-15",
      packageName: "Premium Safari Experience",
      title: "Absolutely incredible experience!",
      content: `This was hands down the best vacation of my life! The wildlife viewing was spectacular - we saw all of the Big Five and so much more. Our guide James was incredibly knowledgeable and passionate about conservation.\n\nThe accommodation was luxurious yet authentic, and the food was amazing. The hot air balloon ride at sunrise was magical. Every detail was perfectly planned and executed.`,
      images: [
        "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=300&h=200&fit=crop",
        "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=300&h=200&fit=crop"
      ],
      ratings: {
        guide: 5,
        accommodation: 5,
        wildlife: 5,
        value: 4
      },
      helpful: 24,
      verified: true
    },
    {
      id: 2,
      customerName: "Michael Chen",
      customerAvatar: "https://randomuser.me/api/portraits/men/45.jpg",
      location: "Toronto, Canada",
      rating: 4,
      date: "2024-08-10",
      packageName: "Essential Safari",
      title: "Great value for money",
      content: `Had a wonderful time on the 3-day safari. Saw lots of animals including lions, elephants, and zebras. The lodge was comfortable and the staff was friendly.\n\nOnly minor complaint was that some of the game drives felt a bit rushed, but overall excellent value for the price. Would definitely recommend for first-time safari goers.`,
      images: [
        "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?w=300&h=200&fit=crop"
      ],
      ratings: {
        guide: 4,
        accommodation: 4,
        wildlife: 5,
        value: 5
      },
      helpful: 18,
      verified: true
    },
    {
      id: 3,
      customerName: "Emma Thompson",
      customerAvatar: "https://randomuser.me/api/portraits/women/28.jpg",
      location: "London, UK",
      rating: 5,
      date: "2024-08-05",
      packageName: "Adventure Safari",
      title: "Perfect for adventure seekers",
      content: `The 7-day adventure safari exceeded all expectations! The walking safaris were thrilling and gave us a completely different perspective on the wildlife.\n\nCamping under the stars was magical, and the photography workshops really helped improve my wildlife photography skills. The conservation activities were educational and meaningful.`,
      images: [
        "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=300&h=200&fit=crop",
        "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=300&h=200&fit=crop",
        "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=300&h=200&fit=crop"
      ],
      ratings: {
        guide: 5,
        accommodation: 4,
        wildlife: 5,
        value: 4
      },
      helpful: 31,
      verified: true
    },
    {
      id: 4,
      customerName: "David Rodriguez",
      customerAvatar: "https://randomuser.me/api/portraits/men/38.jpg",
      location: "Madrid, Spain",
      rating: 4,
      date: "2024-07-28",
      packageName: "Premium Safari Experience",
      title: "Luxury safari done right",
      content: `Beautiful lodge with amazing views and top-notch service. The game drives were well-organized and we saw incredible wildlife. The spa treatments after long days in the safari vehicle were perfect.\n\nFood was excellent with both international and local options. The cultural village visit was a highlight - very authentic and respectful.`,
      images: [],
      ratings: {
        guide: 4,
        accommodation: 5,
        wildlife: 4,
        value: 3
      },
      helpful: 15,
      verified: true
    },
    {
      id: 5,
      customerName: "Lisa Wang",
      customerAvatar: "https://randomuser.me/api/portraits/women/35.jpg",
      location: "Sydney, Australia",
      rating: 5,
      date: "2024-07-20",
      packageName: "Essential Safari",
      title: "First safari - won\'t be the last!",
      content: `This was my first safari and it was absolutely incredible! Our guide was patient with all our questions and really helped us understand the ecosystem.\n\nThe highlight was definitely seeing a pride of lions with cubs. The accommodation was clean and comfortable, and the food was much better than expected. Already planning our next trip!`,
      images: [
        "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?w=300&h=200&fit=crop"
      ],
      ratings: {
        guide: 5,
        accommodation: 4,
        wildlife: 5,
        value: 5
      },
      helpful: 22,
      verified: true
    }
  ];

  const ratingDistribution = {
    5: 68,
    4: 22,
    3: 7,
    2: 2,
    1: 1
  };

  const averageRating = 4.6;
  const totalReviews = 156;

  const filteredReviews = reviews?.filter(review => {
    if (selectedRating === 'all') return true;
    return review?.rating === parseInt(selectedRating);
  });

  const sortedReviews = [...filteredReviews]?.sort((a, b) => {
    switch (sortBy) {
      case 'recent':
        return new Date(b.date) - new Date(a.date);
      case 'oldest':
        return new Date(a.date) - new Date(b.date);
      case 'highest':
        return b?.rating - a?.rating;
      case 'lowest':
        return a?.rating - b?.rating;
      case 'helpful':
        return b?.helpful - a?.helpful;
      default:
        return 0;
    }
  });

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={16}
        className={index < rating ? 'text-yellow-400' : 'text-muted-foreground'}
      />
    ));
  };

  const renderRatingBar = (rating, count) => {
    const percentage = (count / totalReviews) * 100;
    return (
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-1 w-12">
          <span className="text-sm font-medium text-foreground">{rating}</span>
          <Icon name="Star" size={12} className="text-yellow-400" />
        </div>
        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-yellow-400 transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <span className="text-sm text-muted-foreground w-8">{count}</span>
      </div>
    );
  };

  const toggleExpandReview = (reviewId) => {
    setExpandedReview(expandedReview === reviewId ? null : reviewId);
  };

  return (
    <div className="bg-muted py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
            Customer Reviews
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Real experiences from travelers who have explored {destination?.name}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Reviews Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg border border-border p-6 sticky top-24">
              {/* Overall Rating */}
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-foreground mb-2">
                  {averageRating}
                </div>
                <div className="flex items-center justify-center space-x-1 mb-2">
                  {renderStars(Math.round(averageRating))}
                </div>
                <p className="text-sm text-muted-foreground">
                  Based on {totalReviews} reviews
                </p>
              </div>

              {/* Rating Distribution */}
              <div className="space-y-3 mb-6">
                {[5, 4, 3, 2, 1]?.map(rating => (
                  <div key={rating}>
                    {renderRatingBar(rating, ratingDistribution?.[rating])}
                  </div>
                ))}
              </div>

              {/* Filters */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Filter by Rating
                  </label>
                  <select
                    value={selectedRating}
                    onChange={(e) => setSelectedRating(e?.target?.value)}
                    className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="all">All Ratings</option>
                    <option value="5">5 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="3">3 Stars</option>
                    <option value="2">2 Stars</option>
                    <option value="1">1 Star</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Sort by
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e?.target?.value)}
                    className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="recent">Most Recent</option>
                    <option value="oldest">Oldest First</option>
                    <option value="highest">Highest Rating</option>
                    <option value="lowest">Lowest Rating</option>
                    <option value="helpful">Most Helpful</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews List */}
          <div className="lg:col-span-3 space-y-6">
            {sortedReviews?.map((review) => {
              const isExpanded = expandedReview === review?.id;
              const shouldTruncate = review?.content?.length > 300;
              const displayContent = isExpanded || !shouldTruncate 
                ? review?.content 
                : review?.content?.substring(0, 300) + '...';

              return (
                <div key={review?.id} className="bg-card rounded-lg border border-border p-6">
                  {/* Review Header */}
                  <div className="flex items-start space-x-4 mb-4">
                    <Image
                      src={review?.customerAvatar}
                      alt={review?.customerName}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <div>
                          <h3 className="font-semibold text-foreground">
                            {review?.customerName}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {review?.location}
                          </p>
                        </div>
                        {review?.verified && (
                          <div className="flex items-center space-x-1 text-success">
                            <Icon name="CheckCircle" size={16} />
                            <span className="text-xs font-medium">Verified</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="flex items-center space-x-1">
                          {renderStars(review?.rating)}
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {formatDate(review?.date)}
                        </span>
                      </div>
                      
                      <p className="text-sm text-primary font-medium">
                        {review?.packageName}
                      </p>
                    </div>
                  </div>
                  {/* Review Content */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-foreground mb-2">
                      {review?.title}
                    </h4>
                    <div className="text-muted-foreground whitespace-pre-line">
                      {displayContent}
                    </div>
                    {shouldTruncate && (
                      <button
                        onClick={() => toggleExpandReview(review?.id)}
                        className="text-primary text-sm font-medium mt-2 hover:underline"
                      >
                        {isExpanded ? 'Show Less' : 'Read More'}
                      </button>
                    )}
                  </div>
                  {/* Review Images */}
                  {review?.images?.length > 0 && (
                    <div className="mb-4">
                      <div className="flex space-x-2 overflow-x-auto">
                        {review?.images?.map((image, index) => (
                          <div key={index} className="flex-shrink-0">
                            <Image
                              src={image}
                              alt={`Review image ${index + 1}`}
                              className="w-24 h-24 rounded-lg object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {/* Detailed Ratings */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    {Object.entries(review?.ratings)?.map(([category, rating]) => (
                      <div key={category} className="text-center">
                        <div className="text-sm font-medium text-foreground capitalize mb-1">
                          {category}
                        </div>
                        <div className="flex items-center justify-center space-x-1">
                          {renderStars(rating)}
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* Review Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center space-x-4">
                      <button className="flex items-center space-x-1 text-muted-foreground hover:text-foreground transition-organic">
                        <Icon name="ThumbsUp" size={16} />
                        <span className="text-sm">Helpful ({review?.helpful})</span>
                      </button>
                      <button className="flex items-center space-x-1 text-muted-foreground hover:text-foreground transition-organic">
                        <Icon name="MessageCircle" size={16} />
                        <span className="text-sm">Reply</span>
                      </button>
                    </div>
                    <button className="flex items-center space-x-1 text-muted-foreground hover:text-foreground transition-organic">
                      <Icon name="Share" size={16} />
                      <span className="text-sm">Share</span>
                    </button>
                  </div>
                </div>
              );
            })}

            {/* Load More */}
            <div className="text-center">
              <Button variant="outline" size="lg">
                Load More Reviews
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerReviews;