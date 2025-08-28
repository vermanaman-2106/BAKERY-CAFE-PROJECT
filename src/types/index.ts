export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'cakes' | 'pastries' | 'coffee' | 'snacks';
  image: string;
  isAvailable: boolean;
}

export interface OrderForm {
  name: string;
  phone: string;
  item: string;
  quantity: string;
  pickupTime: string;
  deliveryType: 'pickup' | 'delivery';
  specialInstructions?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  date: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: 'cakes' | 'pastries' | 'coffee' | 'ambiance';
}

export interface Specialty {
  id: string;
  title: string;
  description: string;
  icon: string;
}
