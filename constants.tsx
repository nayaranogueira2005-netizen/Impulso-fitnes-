
import { Activity, Coach, ScheduleItem, Notification, ShopItem, Plan } from './types';

export const GYM_NAME = "TU IMPULSO";
export const ACCENT_COLOR = "#FF7A00"; 
export const BRAND_DARK = "#0a192f"; 

export const ACTIVITIES: Activity[] = [
  {
    id: '1',
    name: 'Body Combat',
    description: 'Entrenamiento cardiovascular inspirado en artes marciales para quemar calorías.',
    duration: '45 min',
    intensity: 'Alta',
    imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '2',
    name: 'Funcional',
    description: 'Entrena movimientos naturales del cuerpo para mejorar fuerza y agilidad.',
    duration: '50 min',
    intensity: 'Media',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600'
  }
];

export const SHOP_ITEMS: ShopItem[] = [
  { 
    id: 'p1', 
    name: 'PROTEÍNA ISOLATE', 
    price: '39.90€', 
    icon: 'fas fa-vial',
    description: 'Sabor Vainilla o Chocolate (2kg)'
  },
  { 
    id: 'p2', 
    name: 'PRE-ENTRENO PRO', 
    price: '24.50€', 
    icon: 'fas fa-bolt',
    description: 'Energía explosiva sin efectos'
  },
  { 
    id: 'p3', 
    name: 'CAMISETA TÉCNICA', 
    price: '19.00€', 
    icon: 'fas fa-tshirt',
    description: 'Transpirable · Corte Atlético'
  },
  { 
    id: 'p4', 
    name: 'SHAKER ED. LIMITADA', 
    price: '9.90€', 
    icon: 'fas fa-bottle-water',
    description: 'Antifugas · Libre de BPA'
  }
];

export const PLANS: Plan[] = [
  {
    id: 'plan1',
    name: 'INDIVIDUAL',
    price: '55€',
    features: ['Acceso 24h total', 'App de entrenamiento', 'Duchas individuales'],
    buttonText: 'EMPEZAR AHORA'
  },
  {
    id: 'plan2',
    name: 'PAREJAS',
    price: '45€',
    perPerson: true,
    recommended: true,
    dark: true,
    features: ['Dos accesos 24h', 'Plan nutricional básico', 'Invitación mensual amigos'],
    buttonText: 'ENTRENAR JUNTOS'
  },
  {
    id: 'plan3',
    name: 'FAMILIA',
    price: '35€',
    features: ['Mínimo 3 miembros', 'Matrícula reducida', 'Plan familiar nutrición'],
    buttonText: 'UNIR A LA FAMILIA'
  }
];

export const COACHES: Coach[] = [
  {
    id: 'c1',
    name: 'Adrian Marín',
    specialty: 'Director & Head Coach',
    description: 'Especialista en entrenamiento de fuerza de alta intensidad y biomecánica aplicada.',
    imageUrl: 'https://images.unsplash.com/photo-1567013127542-490d757e51fe?auto=format&fit=crop&q=80&w=400' 
  },
  {
    id: 'c2',
    name: 'Sara Castro',
    specialty: 'Entrenamiento Funcional',
    description: 'Experta en readaptación de lesiones y movilidad. Clases dirigidas de HIIT y Yoga.',
    imageUrl: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&q=80&w=400' 
  },
  {
    id: 'c3',
    name: 'Javi López',
    specialty: 'Nutricionista Deportivo',
    description: 'Encargado de los planes de alimentación y suplementación para optimizar el rendimiento.',
    imageUrl: 'https://images.unsplash.com/photo-1548690312-e3b507d17a4d?auto=format&fit=crop&q=80&w=400' 
  }
];

export const SCHEDULE: ScheduleItem[] = [
  { id: 's1', activityId: '1', time: '08:00', day: 'Lunes', coachId: 'c2' },
  { id: 's2', activityId: '2', time: '10:00', day: 'Lunes', coachId: 'c1' },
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
