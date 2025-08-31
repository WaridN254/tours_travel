import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      location: "New York, USA",
      avatar: "https://randomuser.me/api/portraits/women/32.jpg",
      rating: 5,
      tour: "Ultimate Big Five Safari",
      date: "August 2024",
      content: `Our 12-day safari with Destiny Safari Tours was absolutely incredible! The guides were knowledgeable, the accommodations were luxurious, and we saw all of the Big Five multiple times. The Great Migration was a once-in-a-lifetime experience that brought tears to my eyes. Every detail was perfectly planned, and the 3D virtual tour beforehand helped us prepare for what to expect. Highly recommend!`,
      images: [
        "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        "https://images.unsplash.com/photo-1549366021-9f761d040a94?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
      ],
      verified: true
    },
    {
      id: 2,
      name: "Michael Chen",
      location: "Singapore",
      avatar: "https://randomuser.me/api/portraits/men/45.jpg",
      rating: 5,
      tour: "Gorilla Trekking Adventure",
      date: "July 2024",
      content: `The gorilla trekking experience in Uganda was beyond words. Our guide was exceptional, and seeing the mountain gorillas in their natural habitat was deeply moving. The entire 8-day journey was well-organized, from the comfortable lodges to the cultural visits with local communities. The team at Destiny Safari Tours made sure every moment was special. This trip changed my perspective on wildlife conservation.`,
      images: [
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
      ],
      verified: true
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      location: "Madrid, Spain",
      avatar: "https://randomuser.me/api/portraits/women/28.jpg",
      rating: 5,
      tour: "Classic Kenya Safari",
      date: "September 2024",
      content: `As a solo female traveler, I was initially nervous about going on safari alone. But the team at Destiny Safari Tours made me feel safe and welcomed from day one. The Masai Mara was spectacular, and the cultural interactions with the Masai people were authentic and respectful. The photography opportunities were endless, and I came home with memories that will last forever. Thank you for an amazing adventure!`,
      images: [
        "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
      ],
      verified: true
    },
    {
      id: 4,
      name: "James Thompson",
      location: "London, UK",
      avatar: "https://randomuser.me/api/portraits/men/52.jpg",
      rating: 5,
      tour: "Tanzania Circuit Safari",
      date: "June 2024",
      content: `My wife and I celebrated our 25th anniversary with the Tanzania Circuit Safari, and it exceeded all expectations. The Ngorongoro Crater was absolutely breathtaking, and the variety of wildlife we encountered was incredible. Our guide's expertise and passion for conservation made the experience even more meaningful. The luxury lodges were perfect for our special celebration. We're already planning our next safari with Destiny Safari Tours!`,
      images: [
        "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        "https://images.unsplash.com/photo-1549366021-9f761d040a94?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
      ],
      verified: true
    },
    {
      id: 5,
      name: "Lisa Park",
      location: "Seoul, South Korea",
      avatar: "https://randomuser.me/api/portraits/women/35.jpg",
      rating: 5,
      tour: "Budget Safari Adventure",
      date: "October 2024",
      content: `I was amazed by how much value we got from the budget safari package. Despite being budget-friendly, the experience was top-notch. The camping under the African stars was magical, and our guide was incredibly knowledgeable about wildlife behavior. The group was small and friendly, making it feel like traveling with friends. Destiny Safari Tours proves that you don't need to spend a fortune to have an authentic African safari experience.`,
      images: [
        "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
      ],
      verified: true
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials?.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials?.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials?.length);
    setIsAutoPlaying(false);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials?.length) % testimonials?.length);
    setIsAutoPlaying(false);
  };

  const goToTestimonial = (index) => {
    setCurrentTestimonial(index);
    setIsAutoPlaying(false);
  };

  const currentReview = testimonials?.[currentTestimonial];

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-success/10 text-success rounded-full text-sm font-medium mb-4">
            ⭐ Customer Stories
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            What Our Travelers
            <span className="text-primary block">Are Saying</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Real experiences from real adventurers who have explored Africa's wilderness with us. Their stories inspire our commitment to excellence.
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="max-w-5xl mx-auto mb-12">
          <div className="bg-card rounded-3xl shadow-organic-lg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Content */}
              <div className="p-8 lg:p-12">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <Image
                        src={currentReview?.avatar}
                        alt={currentReview?.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      {currentReview?.verified && (
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                          <Icon name="Check" size={12} color="white" />
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-heading font-semibold text-foreground">
                        {currentReview?.name}
                      </h3>
                      <p className="text-sm text-muted-foreground flex items-center">
                        <Icon name="MapPin" size={12} className="mr-1" />
                        {currentReview?.location}
                      </p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="flex items-center justify-end mb-1">
                      {[...Array(5)]?.map((_, i) => (
                        <Icon
                          key={i}
                          name="Star"
                          size={16}
                          className={`${
                            i < currentReview?.rating ? 'text-warning fill-current' : 'text-border'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground">{currentReview?.date}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-sm font-medium text-primary mb-2">
                    {currentReview?.tour}
                  </p>
                  <blockquote className="text-foreground leading-relaxed">
                    "{currentReview?.content}"
                  </blockquote>
                </div>

                {/* Navigation Controls */}
                <div className="flex items-center justify-between">
                  <div className="flex space-x-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={prevTestimonial}
                      className="h-10 w-10"
                    >
                      <Icon name="ChevronLeft" size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={nextTestimonial}
                      className="h-10 w-10"
                    >
                      <Icon name="ChevronRight" size={16} />
                    </Button>
                  </div>
                  
                  <div className="flex space-x-2">
                    {testimonials?.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => goToTestimonial(index)}
                        className={`w-2 h-2 rounded-full transition-organic ${
                          currentTestimonial === index ? 'bg-primary' : 'bg-border'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Images */}
              <div className="relative h-64 lg:h-auto">
                <div className="grid grid-cols-2 h-full gap-1">
                  {currentReview?.images?.map((image, index) => (
                    <div key={index} className="relative overflow-hidden">
                      <Image
                        src={image}
                        alt={`${currentReview?.tour} photo ${index + 1}`}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                  ))}
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-4xl mx-auto mb-12">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-heading font-bold text-primary mb-2">
              4.9★
            </div>
            <p className="text-sm text-muted-foreground">Average Rating</p>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-heading font-bold text-primary mb-2">
              2,500+
            </div>
            <p className="text-sm text-muted-foreground">Happy Travelers</p>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-heading font-bold text-primary mb-2">
              98%
            </div>
            <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-heading font-bold text-primary mb-2">
              1,200+
            </div>
            <p className="text-sm text-muted-foreground">5-Star Reviews</p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-lg text-text-secondary mb-6">
            Ready to create your own safari story?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" iconName="Calendar" iconPosition="left">
              Book Your Safari
            </Button>
            <Button variant="outline" size="lg" iconName="MessageCircle" iconPosition="left">
              Read More Reviews
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;