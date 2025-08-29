import React from 'react';
import { Coffee, Heart, Users, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import Link from 'next/link';

export default function AboutPage() {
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
              Our Story
            </h1>
            <p className="text-xl text-coffee-100 max-w-2xl mx-auto mb-8">
              From a small dream to a beloved community gathering place
            </p>
          </div>
        </Container>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <Container size="lg">
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h2 className="text-3xl font-bold text-warm-900 mb-6 text-center">
              How It All Began
            </h2>
            <div className="prose prose-lg text-warm-700 max-w-none">
              <p className="mb-6">
                Local Coffee Haven started as a simple idea in 2020: create a space where neighbors could gather, 
                share stories, and enjoy exceptional coffee in a warm, welcoming atmosphere.
              </p>
              <p className="mb-6">
                What began as a small coffee cart has grown into the heart of our downtown community. 
                We&apos;ve watched children take their first steps, students study for exams, 
                and friends reconnect over countless cups of coffee.
              </p>
              <p className="mb-6">
                Our commitment to quality never wavered. We source our beans from local roasters, 
                bake our pastries fresh daily, and treat every customer like family. 
                Because that&apos;s what you are to us - family.
              </p>
              <p>
                Today, we&apos;re proud to be more than just a coffee shop. 
                We&apos;re a community hub, a meeting place, and a home away from home for everyone who walks through our doors.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-warm-900 mb-4">
              What We Believe In
            </h2>
            <p className="text-lg text-warm-600 max-w-2xl mx-auto">
              Our values guide everything we do, from how we source ingredients to how we welcome our community
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl bg-coffee-50">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-coffee-500 rounded-full mb-4">
                <Coffee className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-warm-900 mb-2">Quality First</h3>
              <p className="text-warm-600">
                We never compromise on quality. Every cup of coffee, every pastry, 
                every ingredient is carefully selected and prepared with care.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-cream-50">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-cream-500 rounded-full mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-warm-900 mb-2">Community First</h3>
              <p className="text-warm-600">
                We believe in building strong, supportive communities. 
                Our space is designed to bring people together and foster meaningful connections.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-mint-50">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-mint-500 rounded-full mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-warm-900 mb-2">Local Support</h3>
              <p className="text-warm-600">
                We support local farmers, artisans, and businesses. 
                When you support us, you&apos;re supporting the entire local economy.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-warm-50">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-warm-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-warm-600 max-w-2xl mx-auto">
              The passionate people behind every perfect cup of coffee
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Chen',
                role: 'Founder &amp; Coffee Master',
                bio: 'Started with a dream and a coffee cart. Now creates the perfect brew every day.',
                specialty: 'Pour-over brewing'
              },
              {
                name: 'Mike Rodriguez',
                role: 'Head Barista',
                bio: 'Crafting beautiful latte art and ensuring every customer feels special.',
                specialty: 'Latte art &amp; espresso'
              },
              {
                name: 'Emma Thompson',
                role: 'Pastry Chef',
                bio: 'Baking fresh pastries daily using local ingredients and family recipes.',
                specialty: 'Sourdough &amp; croissants'
              },
              {
                name: 'David Kim',
                role: 'Community Manager',
                bio: 'Organizing events and building connections within our neighborhood.',
                specialty: 'Community events'
              },
              {
                name: 'Lisa Park',
                role: 'Customer Experience',
                bio: 'Making sure every visit feels like coming home to family.',
                specialty: 'Customer service'
              },
              {
                name: 'James Wilson',
                role: 'Operations',
                bio: 'Keeping everything running smoothly so you can enjoy your coffee.',
                specialty: 'Daily operations'
              }
            ].map((member, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="w-20 h-20 bg-coffee-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-10 h-10 text-coffee-600" />
                </div>
                <h3 className="text-lg font-semibold text-warm-900 mb-1 text-center">{member.name}</h3>
                <p className="text-coffee-600 text-sm font-medium mb-2 text-center">{member.role}</p>
                <p className="text-warm-600 text-sm mb-3">{member.bio}</p>
                <p className="text-warm-500 text-xs">
                  <span className="font-medium">Specialty:</span> {member.specialty}
                </p>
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
              Be Part of Our Story
            </h2>
            <p className="text-xl text-coffee-100 mb-8 max-w-2xl mx-auto">
              Visit us today and become part of our growing community. 
              Every customer, every story, every cup of coffee adds to our journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="bg-white text-warm-900 hover:bg-warm-100">
                Visit Us Today
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-warm-900">
                View Menu
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-warm-900">
                Get Directions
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
