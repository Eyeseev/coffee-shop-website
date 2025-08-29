// Website constants and configuration

export const SITE_CONFIG = {
  name: "Local Coffee Haven",
  description: "Your local coffee shop in downtown, serving fresh brews and creating community",
  url: "http://localhost:3000",
  ogImage: "/og-image.jpg",
} as const;

export const NAVIGATION = [
  { name: 'Home', href: '/' },
  { name: 'Menu', href: '/menu' },
  { name: 'About', href: '/about' },
  { name: 'Location', href: '/location' },
] as const;

export const SOCIAL_LINKS = [
  { name: 'Facebook', href: '#', icon: 'facebook' },
  { name: 'Instagram', href: '#', icon: 'instagram' },
  { name: 'Twitter', href: '#', icon: 'twitter' },
] as const;

export const BUSINESS_HOURS = {
  monday: '6:00 AM - 8:00 PM',
  tuesday: '6:00 AM - 8:00 PM',
  wednesday: '6:00 AM - 8:00 PM',
  thursday: '6:00 AM - 8:00 PM',
  friday: '6:00 AM - 8:00 PM',
  saturday: '7:00 AM - 9:00 PM',
  sunday: '7:00 AM - 7:00 PM',
} as const;

export const CONTACT_INFO = {
  phone: '(555) 123-4567',
  email: 'hello@localcoffee.com',
  address: '123 Coffee Street, Downtown, City, ST 12345',
} as const;
