import React from 'react';
import { MapPin, Clock, Phone, Mail, Navigation, Car, Bus, Train, Wifi, Users, Heart } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import Link from 'next/link';

export default function LocationPage() {
  return (
    <div className="min-h-screen bg-warm-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-warm-200">
        <Container>
          <div className="flex items-center justify-between py-6">
            <Link href="/" className="text-2xl font-bold text-coffee-600">
              Local Coffee Haven
            </Link>
            <div className="flex items-center gap-4 text-sm text-warm-600">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>Open Now</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Downtown</span>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Hero Section */}
      <section className="bg-coffee-gradient py-16">
        <Container>
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Find Us
            </h1>
            <p className="text-xl text-coffee-100 max-w-2xl mx-auto mb-8">
              Located in the heart of downtown, we&apos;re easy to find and always ready to welcome you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="bg-white text-warm-900 hover:bg-warm-100">
                Get Directions
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-warm-900">
                Call Us
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Location Details */}
      <section className="py-16">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Address &amp; Contact */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-warm-900 mb-6">Visit Us</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-coffee-500 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-warm-900 mb-1">Address</h3>
                      <p className="text-warm-600 text-lg">
                        123 Coffee Street<br />
                        Downtown, City, ST 12345
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <Clock className="w-6 h-6 text-coffee-500 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-warm-900 mb-1">Hours</h3>
                      <div className="space-y-1 text-warm-600 text-lg">
                        <p>Monday - Friday: 6:00 AM - 8:00 PM</p>
                        <p>Saturday: 7:00 AM - 9:00 PM</p>
                        <p>Sunday: 7:00 AM - 7:00 PM</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-coffee-500 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-warm-900 mb-1">Phone</h3>
                      <p className="text-warm-600 text-lg">(555) 123-4567</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-coffee-500 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-warm-900 mb-1">Email</h3>
                      <p className="text-warm-600 text-lg">hello@localcoffee.com</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="space-y-4">
                <Button variant="primary" size="lg" className="w-full">
                  <Navigation className="w-5 h-5 mr-2" />
                  Get Directions
                </Button>
                <Button variant="outline" size="lg" className="w-full">
                  <Phone className="w-5 h-5 mr-2" />
                  Call to Order
                </Button>
              </div>
            </div>

            {/* Map Placeholder &amp; Features */}
            <div className="space-y-8">
              {/* Map Placeholder */}
              <div className="bg-coffee-100 rounded-2xl p-8">
                <div className="text-center">
                  <div className="w-full h-64 bg-coffee-200 rounded-xl mb-4 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-16 h-16 text-coffee-600 mx-auto mb-4" />
                      <p className="text-coffee-800 font-medium">Interactive Map</p>
                      <p className="text-coffee-700 text-sm">Click to open in Google Maps</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    Open in Google Maps
                  </Button>
                </div>
              </div>

              {/* Local Features */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-warm-900 mb-4">Why Locals Choose Us</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Wifi className="w-5 h-5 text-coffee-500" />
                    <span className="text-warm-700">Free WiFi for remote workers</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-coffee-500" />
                    <span className="text-warm-700">Community events &amp; meetups</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Heart className="w-5 h-5 text-coffee-500" />
                    <span className="text-warm-700">Pet-friendly outdoor seating</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-coffee-500" />
                    <span className="text-warm-700">Local art gallery</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Transportation */}
      <section className="py-16 bg-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-warm-900 mb-4">Getting Here</h2>
            <p className="text-lg text-warm-600 max-w-2xl mx-auto">
              Conveniently located with multiple transportation options
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl bg-warm-50">
              <Car className="w-12 h-12 text-coffee-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-warm-900 mb-2">By Car</h3>
              <p className="text-warm-600 mb-4">
                Street parking available on Coffee Street and nearby side streets
              </p>
              <div className="text-sm text-warm-500">
                <p>Free 2-hour parking</p>
                <p>Metered parking after 2 hours</p>
              </div>
            </div>

            <div className="text-center p-6 rounded-xl bg-warm-50">
              <Bus className="w-12 h-12 text-coffee-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-warm-900 mb-2">By Bus</h3>
              <p className="text-warm-600 mb-4">
                Routes 15, 22, and 45 stop within 2 blocks
              </p>
              <div className="text-sm text-warm-500">
                <p>Bus stop: Coffee St &amp; Main Ave</p>
                <p>Frequency: Every 15-20 minutes</p>
              </div>
            </div>

            <div className="text-center p-6 rounded-xl bg-warm-50">
              <Train className="w-12 h-12 text-coffee-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-warm-900 mb-2">By Train</h3>
              <p className="text-warm-600 mb-4">
                Downtown station is a 10-minute walk away
              </p>
              <div className="text-sm text-warm-500">
                <p>Central Station: 0.5 miles</p>
                <p>Scenic walk through downtown</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Local Area */}
      <section className="py-16 bg-warm-50">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-warm-900 mb-4">Explore the Neighborhood</h2>
            <p className="text-lg text-warm-600 max-w-2xl mx-auto">
              We&apos;re surrounded by local businesses, parks, and cultural attractions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'City Park', distance: '2 blocks', desc: 'Beautiful green space with walking trails' },
              { name: 'Local Market', distance: '1 block', desc: 'Fresh produce and artisanal goods' },
              { name: 'Art Gallery', distance: '3 blocks', desc: 'Rotating exhibits from local artists' },
              { name: 'Library', distance: '4 blocks', desc: 'Quiet study spaces and community events' },
              { name: 'Bike Shop', distance: '2 blocks', desc: 'Rentals and repairs for cyclists' },
              { name: 'Bookstore', distance: '1 block', desc: 'Independent bookstore with coffee nook' },
              { name: 'Music Venue', distance: '3 blocks', desc: 'Live music and performances' },
              { name: 'Farmers Market', distance: '5 blocks', desc: 'Saturdays 8AM-2PM, seasonal produce' }
            ].map((place, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                <h3 className="font-semibold text-warm-900 mb-1">{place.name}</h3>
                <p className="text-coffee-600 text-sm font-medium mb-2">{place.distance}</p>
                <p className="text-warm-600 text-sm">{place.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="bg-coffee-gradient py-16">
        <Container size="lg">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              Ready to Visit?
            </h2>
            <p className="text-xl text-coffee-100 mb-8 max-w-2xl mx-auto">
              We&apos;re open daily and ready to welcome you to our local coffee community. 
              Stop by today and experience the difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="bg-white text-warm-900 hover:bg-warm-100">
                Get Directions
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-warm-900">
                Call (555) 123-4567
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-warm-900">
                View Menu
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
