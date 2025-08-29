import React from 'react';
import { Clock, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import Link from 'next/link';

export default function MenuPage() {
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
              Our Menu
            </h1>
            <p className="text-xl text-coffee-100 max-w-2xl mx-auto mb-8">
              Fresh ingredients, local suppliers, and recipes perfected over years of serving our community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="bg-white text-warm-900 hover:bg-warm-100">
                Call to Order
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-warm-900">
                Get Directions
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Menu Categories */}
      <section className="py-16">
        <Container>
          {/* Coffee Drinks */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-warm-900 mb-4">Coffee &amp; Espresso</h2>
              <p className="text-warm-600 max-w-2xl mx-auto">
                Every cup is brewed fresh throughout the day using locally roasted beans
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: 'Espresso', price: '$3.50', desc: 'Single shot of our signature blend' },
                { name: 'Americano', price: '$4.25', desc: 'Espresso with hot water' },
                { name: 'Cappuccino', price: '$4.75', desc: 'Equal parts espresso, steamed milk, and foam' },
                { name: 'Latte', price: '$4.99', desc: 'Espresso with steamed milk and a light layer of foam' },
                { name: 'Mocha', price: '$5.49', desc: 'Espresso with chocolate and steamed milk' },
                { name: 'Pour Over', price: '$4.75', desc: 'Hand-crafted single cup brewing' },
                { name: 'Cold Brew', price: '$4.99', desc: '16-hour steeped, smooth and refreshing' },
                { name: 'Iced Latte', price: '$5.25', desc: 'Espresso with cold milk over ice' },
                { name: 'Honey Lavender Latte', price: '$5.99', desc: 'Local honey with lavender syrup' }
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-warm-900">{item.name}</h3>
                    <span className="font-bold text-coffee-600">{item.price}</span>
                  </div>
                  <p className="text-warm-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Food &amp; Pastries */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-warm-900 mb-4">Food &amp; Pastries</h2>
              <p className="text-warm-600 max-w-2xl mx-auto">
                Homemade daily using fresh, local ingredients
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: 'Butter Croissant', price: '$3.99', desc: 'Flaky, buttery classic' },
                { name: 'Chocolate Croissant', price: '$4.25', desc: 'Rich chocolate filling' },
                { name: 'Blueberry Muffin', price: '$3.75', desc: 'Fresh blueberries in every bite' },
                { name: 'Avocado Toast', price: '$8.50', desc: 'Sourdough with avocado, sea salt, and red pepper' },
                { name: 'Breakfast Bowl', price: '$12.99', desc: 'Eggs, avocado, quinoa, and seasonal vegetables' },
                { name: 'Grilled Cheese', price: '$7.99', desc: 'Three-cheese blend on artisan bread' },
                { name: 'Maple Pecan Scone', price: '$4.25', desc: 'Sweet and nutty with local maple' },
                { name: 'Quiche Lorraine', price: '$9.99', desc: 'Bacon, cheese, and caramelized onions' },
                { name: 'Seasonal Fruit Bowl', price: '$6.99', desc: 'Fresh local fruits with honey drizzle' }
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-warm-900">{item.name}</h3>
                    <span className="font-bold text-coffee-600">{item.price}</span>
                  </div>
                  <p className="text-warm-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Special Drinks */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-warm-900 mb-4">Seasonal Specials</h2>
              <p className="text-warm-600 max-w-2xl mx-auto">
                Rotating menu featuring local ingredients and creative combinations
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: 'Pumpkin Spice Latte', price: '$6.49', desc: 'Fall favorite with real pumpkin puree' },
                { name: 'Peppermint Mocha', price: '$6.49', desc: 'Holiday classic with crushed candy canes' },
                { name: 'Lavender Honey Latte', price: '$5.99', desc: 'Floral notes with local honey' },
                { name: 'Maple Cinnamon Latte', price: '$5.99', desc: 'Vermont maple syrup with warm spices' },
                { name: 'Rose Cardamom Latte', price: '$6.25', desc: 'Elegant floral with aromatic spices' },
                { name: 'Salted Caramel Mocha', price: '$6.49', desc: 'Sweet and salty perfection' }
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border-l-4 border-coffee-500">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-warm-900">{item.name}</h3>
                    <span className="font-bold text-coffee-600">{item.price}</span>
                  </div>
                  <p className="text-warm-600 text-sm">{item.desc}</p>
                  <div className="mt-3">
                    <span className="inline-block bg-coffee-100 text-coffee-800 text-xs px-2 py-1 rounded-full">
                      Limited Time
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-16 border-t border-warm-200">
        <Container size="lg">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-warm-900 mb-6">
              Hungry for More?
            </h2>
            <p className="text-lg text-warm-600 mb-8 max-w-2xl mx-auto">
              Visit us today to experience our full menu and warm community atmosphere. 
              We&apos;re open daily and ready to serve you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg">
                Call (555) 123-4567
              </Button>
              <Button variant="outline" size="lg">
                Get Directions
              </Button>
            </div>
            <div className="mt-8 p-6 bg-coffee-50 rounded-xl">
              <h3 className="font-semibold text-warm-900 mb-3">Today&apos;s Hours</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-warm-600">
                <div>
                  <span className="font-medium">Monday - Friday:</span><br />
                  6:00 AM - 8:00 PM
                </div>
                <div>
                  <span className="font-medium">Saturday:</span><br />
                  7:00 AM - 9:00 PM
                </div>
                <div>
                  <span className="font-medium">Sunday:</span><br />
                  7:00 AM - 7:00 PM
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
