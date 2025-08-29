import React from 'react';
import { Coffee, MapPin, Clock, Phone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-coffee-900 via-coffee-800 to-warm-900 overflow-hidden min-h-[80vh] sm:min-h-[85vh] lg:min-h-[90vh] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/images/hero/coffee-hero-3.png" 
          alt="Coffee shop atmosphere" 
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Coffee-themed Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #d9902f 2px, transparent 2px)`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>
      
      {/* Coffee-themed Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-coffee-900/80 via-coffee-800/70 to-warm-900/80"></div>
      
      <Container className="relative z-10 py-16 sm:py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-[#d9902f] text-white rounded-full text-xs sm:text-sm font-medium mb-4 sm:mb-6 shadow-lg">
              <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Located in Downtown</span>
              <span className="sm:hidden">Downtown</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight">
              <span className="block">Your Local</span>
              <span className="block text-[#d9902f] drop-shadow-lg">Coffee Haven</span>
            </h1>
            
            <p className="text-base sm:text-lg lg:text-xl text-warm-100 mb-6 sm:mb-8 max-w-2xl mx-auto lg:mx-0">
              Just steps away from your daily routine. Fresh-brewed coffee, 
              homemade pastries, and a warm community atmosphere that feels like home.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8 justify-center lg:justify-start">
              <Button variant="primary" size="lg" className="animate-scale-in touch-target bg-[#d9902f] hover:bg-[#c17a1f] text-white shadow-lg">
                <span className="hidden sm:inline">View Today&apos;s Menu</span>
                <span className="sm:hidden">View Menu</span>
              </Button>
              <Button variant="outline" size="lg" className="animate-scale-in border-[#d9902f] text-[#d9902f] hover:bg-[#d9902f] hover:text-white touch-target transition-all duration-300">
                Get Directions
              </Button>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-xs sm:text-sm text-warm-200 justify-center lg:justify-start">
              <div className="flex items-center gap-2">
                <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-[#d9902f]" />
                <span className="hidden sm:inline">Open Daily 6AM-8PM</span>
                <span className="sm:hidden">Open Daily</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3 h-3 sm:w-4 sm:h-4 text-[#d9902f]" />
                <span className="hidden sm:inline">(555) 123-4567</span>
                <span className="sm:hidden">Call Us</span>
              </div>
            </div>
          </div>
          
          {/* Right Content - Today&apos;s Special */}
          <div className="relative order-1 lg:order-2 mb-8 lg:mb-0">
            <div className="bg-warm-50/95 backdrop-blur-sm rounded-xl p-4 sm:p-6 shadow-xl border border-[#d9902f]/20">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-[#d9902f] rounded-full mb-3 sm:mb-4 animate-bounce-gentle shadow-lg">
                  <Coffee className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-coffee-900 mb-2 sm:mb-3">Today&apos;s Special</h3>
                <p className="text-[#d9902f] font-semibold mb-2 sm:mb-3 text-sm">Caramel Macchiato</p>
                <p className="text-xl sm:text-2xl font-bold text-coffee-800 mb-2 sm:mb-3">$4.99</p>
                <p className="text-xs text-warm-600 mb-3 sm:mb-4">Available until 2PM</p>
                <Button variant="primary" size="sm" className="touch-target w-full sm:w-auto bg-[#d9902f] hover:bg-[#c17a1f] text-white shadow-md">
                  Order Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
