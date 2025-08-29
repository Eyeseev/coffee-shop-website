import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Heart, Wifi, Users } from 'lucide-react';
import { SOCIAL_LINKS, BUSINESS_HOURS, CONTACT_INFO } from '@/lib/constants';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-warm-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-coffee-400 mb-4">
              Local Coffee Haven
            </h3>
            <p className="text-warm-300 mb-6 max-w-md">
              Your local coffee shop in downtown, serving fresh brews, homemade pastries, 
              and creating a warm community atmosphere that feels like home.
            </p>
            <div className="flex space-x-4 mb-6">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-warm-400 hover:text-coffee-400 transition-colors duration-200 p-2 rounded-full hover:bg-warm-800"
                >
                  {social.name === 'Facebook' && <Facebook className="h-5 w-5" />}
                  {social.name === 'Instagram' && <Instagram className="h-5 w-5" />}
                  {social.name === 'Twitter' && <Twitter className="h-5 w-5" />}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-4 text-sm text-warm-400">
              <div className="flex items-center gap-2">
                <Wifi className="w-4 h-4" />
                <span>Free WiFi</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4" />
                <span>Pet Friendly</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>Community Events</span>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-coffee-200">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-coffee-400" />
                <span className="text-warm-300">{CONTACT_INFO.address}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-coffee-400" />
                <span className="text-warm-300">{CONTACT_INFO.phone}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-coffee-400" />
                <span className="text-warm-300">{CONTACT_INFO.email}</span>
              </div>
            </div>
            <div className="mt-4">
              <Link href="/location" className="text-coffee-400 hover:text-coffee-300 text-sm font-medium">
                Get Directions →
              </Link>
            </div>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-coffee-200">Hours</h4>
            <div className="space-y-2">
              {Object.entries(BUSINESS_HOURS).map(([day, hours]) => (
                <div key={day} className="flex justify-between">
                  <span className="text-warm-300 capitalize">{day}</span>
                  <span className="text-warm-300">{hours}</span>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Link href="/menu" className="text-coffee-400 hover:text-coffee-300 text-sm font-medium">
                View Menu →
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-warm-800 mt-8 pt-8 text-center">
          <p className="text-warm-400">
            © {new Date().getFullYear()} Local Coffee Haven. All rights reserved.
          </p>
          <p className="text-warm-500 text-sm mt-2">
            Supporting local farmers and creating community connections since 2020
          </p>
        </div>
      </div>
    </footer>
  );
}
