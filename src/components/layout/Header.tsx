"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { NAVIGATION, CONTACT_INFO } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  // Close menu on escape key
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    }

    if (isMenuOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isMenuOpen]);

  return (
    <header className="bg-gradient-to-r from-[#d9902f] via-[#e6a94a] to-[#d9902f] shadow-warm sticky top-0 z-50 border-b border-[#c17a1f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-white hover:text-warm-50 transition-colors duration-200">
              Local Coffee Haven
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {NAVIGATION.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-white hover:text-warm-50 px-3 py-2 text-sm font-medium transition-colors duration-200 relative group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="outline" size="sm" className="flex items-center gap-2 border-white text-white hover:bg-white hover:text-[#d9902f] transition-colors duration-200">
              <Phone className="w-4 h-4" />
              Call Us
            </Button>
            <Button variant="primary" size="sm" className="bg-white text-[#d9902f] hover:bg-warm-50 transition-colors duration-200">
              View Menu
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 border-white text-white hover:bg-white hover:text-[#d9902f] transition-colors duration-200"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <div className="fixed inset-0 bg-black/20 z-40 md:hidden" />
            
            {/* Menu */}
            <div 
              ref={menuRef}
              className="md:hidden animate-slide-down relative z-50"
            >
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-[#d9902f] shadow-lg">
                {NAVIGATION.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-warm-700 hover:text-[#d9902f] block px-3 py-2 text-base font-medium transition-colors duration-200 rounded-md hover:bg-warm-50"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-4 space-y-3">
                  <Button variant="outline" size="sm" className="w-full flex items-center justify-center gap-2 border-[#d9902f] text-[#d9902f] hover:bg-[#d9902f] hover:text-white transition-colors duration-200">
                    <Phone className="w-4 h-4" />
                    Call {CONTACT_INFO.phone}
                  </Button>
                  <Button variant="primary" size="sm" className="w-full bg-[#d9902f] text-white hover:bg-[#c17a1f] transition-colors duration-200">
                    View Menu
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
