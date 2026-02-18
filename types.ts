import { ReactNode } from 'react';

export type Page = 'home' | 'products' | 'services' | 'contact' | 'about';

export interface ProductItem {
  id: string;
  cat: string;
  type: 'product' | 'service';
  name: string;
  price: number;
  desc: string;
  details: string;
  icon: ReactNode;
  highlight?: boolean;
}

export interface CartItem extends ProductItem {
  qty: number;
}

export interface ModelInfo {
  name: string;
  provider: string;
  color: string;
  icon: string;
}