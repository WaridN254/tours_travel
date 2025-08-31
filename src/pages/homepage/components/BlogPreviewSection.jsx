import React from 'react';

import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const BlogPreviewSection = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Best Time to Visit Serengeti for the Great Migration",
      excerpt: "Discover the optimal months to witness the spectacular wildebeest migration and plan your safari for maximum wildlife viewing opportunities.",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Travel Guide",
      author: "Dr. Jane Safari",
      authorAvatar: "https://randomuser.me/api/portraits/women/45.jpg",
      publishDate: "December 15, 2024",
      readTime: "8 min read",
      tags: ["Serengeti", "Migration", "Wildlife", "Tanzania"],
      featured: true
    },
    {
      id: 2,
      title: "Essential Packing List for Your First African Safari",
      excerpt: "A comprehensive guide to packing smart for your safari adventure, including clothing, gear, and photography equipment recommendations.",
      image: "https://images.unsplash.com/photo-1549366021-9f761d040a94?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Preparation",
      author: "Michael Explorer",
      authorAvatar: "https://randomuser.me/api/portraits/men/38.jpg",
      publishDate: "December 12, 2024",
      readTime: "6 min read",
      tags: ["Packing", "Safari Gear", "Tips", "Preparation"],
      featured: false
    },
    {
      id: 3,
      title: "Conservation Success Stories: How Safari Tourism Helps Wildlife",
      excerpt: "Learn about the positive impact of responsible safari tourism on wildlife conservation and local communities across East Africa.",
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Conservation",
      author: "Sarah Green",
      authorAvatar: "https://randomuser.me/api/portraits/women/29.jpg",
      publishDate: "December 10, 2024",
      readTime: "10 min read",
      tags: ["Conservation", "Community", "Impact", "Wildlife"],
      featured: false
    },
    {
      id: 4,
      title: "Photography Tips for Capturing the Perfect Safari Moments",
      excerpt: "Professional photographer shares expert tips for taking stunning wildlife photos during your African safari adventure.",
      image: "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Photography",
      author: "David Lens",
      authorAvatar: "https://randomuser.me/api/portraits/men/42.jpg",
      publishDate: "December 8, 2024",
      readTime: "12 min read",
      tags: ["Photography", "Wildlife", "Tips", "Camera"],
      featured: false
    },
    {
      id: 5,
      title: "Cultural Encounters: Meeting the Masai People",
      excerpt: "Experience authentic cultural exchanges with the Masai community and learn about their traditional way of life and customs.",
      image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Culture",
      author: "Emma Cultural",
      authorAvatar: "https://randomuser.me/api/portraits/women/33.jpg",
      publishDate: "December 5, 2024",
      readTime: "7 min read",
      tags: ["Culture", "Masai", "Community", "Traditions"],
      featured: false
    },
    {
      id: 6,
      title: "Luxury Safari Lodges: Where Comfort Meets Wilderness",
      excerpt: "Explore the finest luxury safari accommodations that offer world-class amenities while maintaining harmony with nature.",
      image: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Accommodation",
      author: "Robert Luxury",
      authorAvatar: "https://randomuser.me/api/portraits/men/48.jpg",
      publishDate: "December 3, 2024",
      readTime: "9 min read",
      tags: ["Luxury", "Lodges", "Accommodation", "Comfort"],
      featured: false
    }
  ];

  const getCategoryColor = (category) => {
    const colors = {
      "Travel Guide": "bg-primary/10 text-primary",
      "Preparation": "bg-secondary/10 text-secondary",
      "Conservation": "bg-success/10 text-success",
      "Photography": "bg-accent/10 text-accent",
      "Culture": "bg-warning/10 text-warning",
      "Accommodation": "bg-destructive/10 text-destructive"
    };
    return colors?.[category] || "bg-muted text-muted-foreground";
  };

  const featuredPost = blogPosts?.find(post => post?.featured);
  const regularPosts = blogPosts?.filter(post => !post?.featured)?.slice(0, 5);

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
            📖 Safari Insights
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Expert Travel
            <span className="text-primary block">Guides & Tips</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Get insider knowledge from our safari experts, conservation specialists, and seasoned travelers to make your African adventure unforgettable.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Featured Post */}
          <div className="lg:col-span-2">
            {featuredPost && (
              <article className="group bg-card rounded-2xl overflow-hidden shadow-organic hover:shadow-organic-lg transition-organic duration-500 hover-lift">
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={featuredPost?.image}
                    alt={featuredPost?.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Featured Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-xs font-medium">
                      Featured
                    </span>
                  </div>

                  {/* Category */}
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(featuredPost?.category)}`}>
                      {featuredPost?.category}
                    </span>
                  </div>

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>

                <div className="p-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <Image
                      src={featuredPost?.authorAvatar}
                      alt={featuredPost?.author}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-medium text-foreground">{featuredPost?.author}</p>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <span>{featuredPost?.publishDate}</span>
                        <span>•</span>
                        <span>{featuredPost?.readTime}</span>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-2xl font-heading font-bold text-foreground mb-3 group-hover:text-primary transition-organic">
                    {featuredPost?.title}
                  </h3>
                  
                  <p className="text-text-secondary mb-4 leading-relaxed">
                    {featuredPost?.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {featuredPost?.tags?.slice(0, 4)?.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-muted text-muted-foreground rounded-md text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <Button variant="outline" iconName="ArrowRight" iconPosition="right">
                    Read Full Article
                  </Button>
                </div>
              </article>
            )}
          </div>

          {/* Regular Posts */}
          <div className="space-y-6">
            <h3 className="text-xl font-heading font-semibold text-foreground mb-4">
              Latest Articles
            </h3>
            
            {regularPosts?.map((post) => (
              <article
                key={post?.id}
                className="group bg-card rounded-xl p-4 shadow-organic-sm hover:shadow-organic transition-organic duration-300 hover-lift"
              >
                <div className="flex space-x-4">
                  <div className="relative w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={post?.image}
                      alt={post?.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(post?.category)}`}>
                        {post?.category}
                      </span>
                      <span className="text-xs text-muted-foreground">{post?.readTime}</span>
                    </div>
                    
                    <h4 className="text-sm font-heading font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-organic">
                      {post?.title}
                    </h4>
                    
                    <p className="text-xs text-text-secondary line-clamp-2 mb-2">
                      {post?.excerpt}
                    </p>
                    
                    <div className="flex items-center space-x-2">
                      <Image
                        src={post?.authorAvatar}
                        alt={post?.author}
                        className="w-4 h-4 rounded-full object-cover"
                      />
                      <span className="text-xs text-muted-foreground">{post?.author}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}

            {/* View All Button */}
            <div className="pt-4">
              <Button variant="outline" fullWidth iconName="BookOpen" iconPosition="left">
                View All Articles
              </Button>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-gradient-to-r from-primary/10 via-secondary/5 to-accent/10 rounded-2xl p-8 text-center">
          <div className="max-w-2xl mx-auto">
            <Icon name="Mail" size={48} className="text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-heading font-bold text-foreground mb-4">
              Stay Updated with Safari Insights
            </h3>
            <p className="text-text-secondary mb-6">
              Get the latest travel guides, conservation news, and exclusive safari tips delivered to your inbox every month.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-organic"
              />
              <Button iconName="Send" iconPosition="right">
                Subscribe
              </Button>
            </div>
            
            <p className="text-xs text-muted-foreground mt-4">
              No spam, unsubscribe anytime. We respect your privacy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogPreviewSection;