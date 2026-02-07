
import { Activity, Coach, ScheduleItem, Notification, ShopItem, Plan } from './types';

export const GYM_NAME = "TUIMPULSO";
export const ACCENT_COLOR = "#FF7A00"; 
export const BRAND_DARK = "#0a192f"; 

export const ACTIVITIES: Activity[] = [
  {
    id: '1',
    name: 'Body Combat',
    description: 'Entrenamiento cardiovascular inspirado en artes marciales para quemar calorías.',
    duration: '45 min',
    intensity: 'Alta',
    imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '2',
    name: 'Funcional',
    description: 'Entrena movimientos naturales del cuerpo para mejorar fuerza y agilidad.',
    duration: '50 min',
    intensity: 'Media',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400'
  }
];

export const SHOP_ITEMS: ShopItem[] = [
  { 
    id: 'p1', 
    name: 'FITFUEL SNACKS BUNDLE', 
    price: '12.50€', 
    imageUrl: 'https://images.unsplash.com/photo-1622467820349-36934371f760?auto=format&fit=crop&q=80&w=600' // Snacks saludables/barritas
  },
  { 
    id: 'p2', 
    name: 'SUPLEMENTACIÓN ELITE', 
    price: '49.90€', 
    imageUrl: 'https://images.unsplash.com/photo-1593094439170-a2951244821f?auto=format&fit=crop&q=80&w=600' // Botella de batido/shaker y botes de suplementos
  },
  { 
    id: 'p3', 
    name: 'CONJUNTO OFFICIAL IMPULSO', 
    price: '65.00€', 
    imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600' // Ropa deportiva/sudadera
  },
  { 
    id: 'p4', 
    name: 'WHEY PROTEIN 2KG', 
    price: '34.90€', 
    imageUrl: 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&q=80&w=600' // Bote de proteína Whey
  }
];

export const PLANS: Plan[] = [
  {
    id: 'plan1',
    name: 'INDIVIDUAL',
    price: '55€',
    features: ['Acceso 24h total', 'App de entrenamiento'],
    buttonText: 'EMPEZAR AHORA'
  },
  {
    id: 'plan2',
    name: 'PAREJAS',
    price: '45€',
    perPerson: true,
    recommended: true,
    dark: true,
    features: ['Dos accesos 24h', 'Plan nutricional básico'],
    buttonText: 'ENTRENAR JUNTOS'
  },
  {
    id: 'plan3',
    name: 'FAMILIA',
    price: '35€',
    features: ['Mínimo 3 miembros', 'Matrícula reducida'],
    buttonText: 'UNIR A LA FAMILIA'
  }
];

export const COACHES: Coach[] = [
  {
    id: 'c1',
    name: 'Carlos Ruiz',
    specialty: 'Monitor Fitness',
    description: 'Especialista en entrenamiento de fuerza y técnica avanzada de musculación.',
    imageUrl: 'https://images.unsplash.com/photo-1567013127542-490d757e51fe?auto=format&fit=crop&q=80&w=400' 
  },
  {
    id: 'c2',
    name: 'Elena Martínez',
    specialty: 'Monitora G-Class',
    description: 'Experta en clases dirigidas de alta intensidad y acondicionamiento metabólico.',
    imageUrl: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&q=80&w=400' 
  },
  {
    id: 'c3',
    name: 'Sofía García',
    specialty: 'Monitora Personal',
    description: 'Especializada en transformación física femenina y nutrición deportiva.',
    imageUrl: 'https://images.unsplash.com/photo-1548690312-e3b507d17a4d?auto=format&fit=crop&q=80&w=400' 
  }
];

export const SCHEDULE: ScheduleItem[] = [
  { id: 's1', activityId: '1', time: '08:00', day: 'Lunes', coachId: 'c2' },
  { id: 's2', activityId: '2', time: '10:00', day: 'Lunes', coachId: 'c1' },
  { id: 's3', activityId: '1', time: '18:30', day: 'Martes', coachId: 'c3' },
];

export const NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    title: '¡Nueva Apertura!',
    message: 'Nuestras instalaciones ya están abiertas 24h para todos los socios.',
    date: 'Hoy',
    type: 'info'
  }
];
