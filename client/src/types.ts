/**
 * src/types.ts
 * Полный перечень интерфейсов проекта L_Shop
 */

export interface IUser {
  id: string;
  name: string;
  email: string;
  login: string;
  phone?: string;
}

export type RegisterFormData = Pick<IUser, 'name' | 'email' | 'login'> & { 
  password: string; 
};

export interface IProduct {
  id: string;
  title: string;
  description: string;
  price: number;
  oldPrice?: number;
  category: string;
  inStock: boolean;
  weight: number;   
  spicinessLevel: number; 
  imageUrl?: string;
}

export interface ICartItem {
  product: IProduct;
  quantity: number;
}

export interface IDeliveryState {
  address: string;
  phone: string;
  email: string;
  comment?: string;
  paymentMethod: 'card' | 'cash';
}

export interface IOrder {
  id?: string;
  userId: string;
  items: ICartItem[];
  delivery: IDeliveryState;
  totalPrice: number;
  createdAt: string;
}