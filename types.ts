
export interface Trainer {
  id: string;
  name: string;
  specialty: string;
  image: string;
  bio: string;
}

export interface Course {
  id: string;
  title: string;
  desc: string;
  image: string;
  price: string;
  icon: string;
  msg: string;
  telegram?: string;
  phone?: string;
  location?: string;
  watchUrl?: string;
  isOffer?: boolean;
}

export interface Work {
  id: string;
  title: string;
  beforeImage: string;
  afterImage: string;
  price: string;
  description: string;
  telegram?: string;
  phone?: string;
}

export interface SiteSettings {
  siteName: string;
  location: string;
  phoneNumber: string;
  timeFormat: '12h' | '24h';
  uiScale?: 'small' | 'medium' | 'large';
  telegram?: string;
  facebook?: string;
}

export interface AppData {
  courses: Course[];
  works: Work[];
  trainers: Trainer[];
  settings: SiteSettings;
}
