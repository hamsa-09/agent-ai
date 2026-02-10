export interface User {
  id: number;
  email: string;
  name: string;
  role: 'customer' | 'expert';
  password?: string; // Should be handled carefully
  phone?: string;
  address?: string;
  // Expert specific
  status?: 'online' | 'offline';
  isVerified?: boolean;
  serviceCategory?: string;
  rating?: number;
  experience?: string;
  pricePerHour?: number;
  about?: string;
  imageUrl?: string;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}

export enum UserRole {
  CUSTOMER = 'customer',
  EXPERT = 'expert'
}
