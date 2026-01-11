
export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  STORE_OWNER = 'STORE_OWNER',
  STORE_ADMIN = 'STORE_ADMIN',
  TECHNICIAN = 'TECHNICIAN',
  MARKETING = 'MARKETING',
  CUSTOMER = 'CUSTOMER'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  storeId?: string;
  avatar?: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  stock: number;
  category: 'Laptop' | 'Accessory' | 'Part';
  description: string;
  image: string;
  storeId: string;
  specs?: Record<string, string>;
}

export interface ServiceTicket {
  id: string;
  customerId: string;
  deviceModel: string;
  issue: string;
  status: 'PENDING' | 'DIAGNOSING' | 'REPAIRING' | 'READY' | 'COMPLETED';
  technicianId?: string;
  createdAt: string;
  estimate?: number;
}

export interface Store {
  id: string;
  name: string;
  location: string;
  ownerId: string;
  rating: number;
  verified: boolean;
}

export interface AnalyticsData {
  date: string;
  revenue: number;
  orders: number;
  services: number;
}
