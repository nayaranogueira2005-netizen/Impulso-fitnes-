
export interface Coach {
  id: string;
  name: string;
  specialty: string;
  description: string;
  imageUrl: string;
}

export interface Activity {
  id: string;
  name: string;
  description: string;
  duration: string;
  intensity: 'Baja' | 'Media' | 'Alta';
  imageUrl: string;
}

export interface ScheduleItem {
  id: string;
  activityId: string;
  time: string;
  day: string;
  coachId: string;
}

export interface ShopItem {
  id: string;
  name: string;
  price: string;
  imageUrl?: string;
  icon?: string;
  description?: string;
}

export interface Plan {
  id: string;
  name: string;
  price: string;
  perPerson?: boolean;
  features: string[];
  recommended?: boolean;
  buttonText: string;
  dark?: boolean;
}

export type Section = 'home' | 'classes' | 'schedule' | 'coaches' | 'about' | 'location' | 'contact' | 'shop' | 'pricing';

export interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  type: 'info' | 'promo' | 'alert';
}
