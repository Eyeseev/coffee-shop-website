import React from 'react';
import { Coffee, Clock, MapPin, Star, Phone, Calendar, Award } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Hero } from '@/components/sections/Hero';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Local Focus */}
      <Hero />

      {/* Local Menu Highlights */}
      <section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-warm-900 mb-4">
              What&apos;s Brewing Today?
            </h2>
            <p className="text-lg text-warm-600 max-w-2xl mx-auto">
              Fresh ingredients, local suppliers, and recipes perfected over years of serving our community.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Coffee Category */}
            <div className="bg-coffee-50 rounded-2xl p-8 hover:shadow-xl transition-colors duration-300 group">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-coffee-500 rounded-full mb-4 group-hover:bg-coffee-600 transition-colors duration-300">
                  <Coffee className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-warm-900 mb-4">Artisan Coffee</h3>
                <div className="space-y-3 text-left">
                  <div className="flex justify-between">
                    <span className="text-warm-700">Espresso</span>
                    <span className="font-semibold text-coffee-600">$3.50</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-warm-700">Cappuccino</span>
                    <span className="font-semibold text-coffee-600">$4.25</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-warm-700">Pour Over</span>
                    <span className="font-semibold text-coffee-600">$4.75</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="mt-6 w-full">
                  View Full Menu
                </Button>
              </div>
            </div>

            {/* Food Category */}
            <div className="bg-cream-50 rounded-2xl p-8 hover:shadow-xl transition-colors duration-300 group">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-cream-500 rounded-full mb-4 group-hover:bg-cream-600 transition-colors duration-300">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-warm-900 mb-4">Fresh Bites</h3>
                <div className="space-y-3 text-left">
                  <div className="flex justify-between">
                    <span className="text-warm-700">Croissant</span>
                    <span className="font-semibold text-cream-600">$3.99</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-warm-700">Avocado Toast</span>
                    <span className="font-semibold text-cream-600">$8.50</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-warm-700">Breakfast Bowl</span>
                    <span className="font-semibold text-cream-600">$12.99</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="mt-6 w-full">
                  View Full Menu
                </Button>
              </div>
            </div>

            {/* Special Category */}
            <div className="bg-mint-50 rounded-2xl p-8 hover:shadow-xl transition-colors duration-300 group">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-mint-500 rounded-full mb-4 group-hover:bg-mint-600 transition-colors duration-300">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-warm-900 mb-4">Local Favorites</h3>
                <div className="space-y-3 text-left">
                  <div className="flex justify-between">
                    <span className="text-warm-700">Honey Lavender Latte</span>
                    <span className="font-semibold text-mint-600">$5.99</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-warm-700">Maple Pecan Scone</span>
                    <span className="font-semibold text-mint-600">$4.25</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-warm-700">Seasonal Blend</span>
                    <span className="font-semibold text-mint-600">$4.50</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="mt-6 w-full">
                  View Full Menu
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Location & Hours Section */}
      <section className="py-20 bg-warm-50">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-warm-900 mb-6">
                Come Visit Us
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-coffee-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-warm-900 mb-1">Address</h3>
                    <p className="text-warm-600">123 Coffee Street<br />Downtown, City, ST 12345</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-coffee-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-warm-900 mb-1">Hours</h3>
                    <div className="space-y-1 text-warm-600">
                      <p>Monday - Friday: 6:00 AM - 8:00 PM</p>
                      <p>Saturday: 7:00 AM - 9:00 PM</p>
                      <p>Sunday: 7:00 AM - 7:00 PM</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-coffee-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-warm-900 mb-1">Contact</h3>
                    <p className="text-warm-600">(555) 123-4567<br />hello@localcoffee.com</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button variant="primary" size="lg">
                  Get Directions
                </Button>
                <Button variant="outline" size="lg">
                  Call to Order
                </Button>
              </div>
            </div>
            <div className="bg-coffee-100 rounded-2xl p-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-warm-900 mb-6">Why Locals Love Us</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-coffee-500 rounded-full"></div>
                    <span className="text-warm-700">Free WiFi for remote workers</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-coffee-500 rounded-full"></div>
                    <span className="text-warm-700">Local art on display</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-coffee-500 rounded-full"></div>
                    <span className="text-warm-700">Community events &amp; meetups</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-coffee-500 rounded-full"></div>
                    <span className="text-warm-700">Pet-friendly outdoor seating</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-coffee-500 rounded-full"></div>
                    <span className="text-warm-700">Supporting local farmers</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-warm-900 mb-4">
              What Our Community Says
            </h2>
            <p className="text-lg text-warm-600 max-w-2xl mx-auto">
              Real reviews from real locals who&apos;ve made us their daily coffee spot.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-warm-50 rounded-2xl p-8 text-center">
              <div className="flex justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-coffee-400 fill-current" />
                ))}
              </div>
              <blockquote className="text-lg text-warm-700 mb-4">
                &ldquo;I&apos;ve been coming here every morning for 3 years. The staff knows my name and my order. It&apos;s like having coffee with family.&rdquo;
              </blockquote>
              <cite className="text-warm-600 font-medium">— Mike T., Daily Regular</cite>
            </div>

            <div className="bg-warm-50 rounded-2xl p-8 text-center">
              <div className="flex justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-coffee-400 fill-current" />
                ))}
              </div>
              <blockquote className="text-lg text-warm-700 mb-4">
                &ldquo;Best coffee in town! I bring all my clients here for meetings. The atmosphere is perfect for business discussions.&rdquo;
              </blockquote>
              <cite className="text-warm-600 font-medium">— Sarah L., Business Owner</cite>
            </div>

            <div className="bg-warm-50 rounded-2xl p-8 text-center">
              <div className="flex justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-coffee-400 fill-current" />
                ))}
              </div>
              <blockquote className="text-lg text-warm-700 mb-4">
                &ldquo;The seasonal drinks are amazing! I love how they use local ingredients. You can taste the difference.&rdquo;
              </blockquote>
              <cite className="text-warm-600 font-medium">— David K., Food Blogger</cite>
            </div>
          </div>
        </Container>
      </section>

      {/* Urgency CTA Section */}
      <section className="py-20 bg-coffee-gradient">
        <Container size="lg">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Join the Local Coffee Community?
            </h2>
            <p className="text-xl text-coffee-100 mb-8 max-w-2xl mx-auto">
              Stop by today and experience why we&apos;re the neighborhood&apos;s favorite coffee spot. 
              Your perfect cup is waiting.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="bg-white text-warm-900 hover:bg-warm-100">
                View Full Menu
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-warm-900">
                Get Directions
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-warm-900">
                Call (555) 123-4567
              </Button>
            </div>
            <p className="text-coffee-100 text-sm mt-6">
              Open daily • Free WiFi • Pet-friendly patio • Local art gallery
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
