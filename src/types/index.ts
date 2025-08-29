// Common types for the coffee shop website

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'coffee' | 'tea' | 'food' | 'dessert';
  image?: string;
  available: boolean;
}

export interface CoffeeShop {
  name: string;
  address: string;
  phone: string;
  email: string;
  hours: {
    [key: string]: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  content: string;
  rating: number;
  date: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}
