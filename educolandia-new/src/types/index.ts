// Tipos de Produtos
export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  category: string;
  tags: string[];
  variants: ProductVariant[];
  isDigital: boolean;
  downloadUrl?: string;
  rating: number;
  reviewCount: number;
  createdAt: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  price: number;
  sku: string;
  inventory: number;
  size?: string;
  color?: string;
}

// Tipos do Carrinho
export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
  itemCount: number;
}

// Tipos do Blog
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: Author;
  publishedAt: string;
  coverImage: string;
  category: string;
  tags: string[];
  readTime: number;
}

export interface Author {
  name: string;
  avatar: string;
  bio: string;
}

// Tipos de Usuário
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'customer' | 'admin';
  orders: Order[];
  downloads: DigitalDownload[];
}

export interface Order {
  id: string;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  items: CartItem[];
  createdAt: string;
  yampiOrderId?: string;
}

export interface DigitalDownload {
  id: string;
  productId: string;
  productName: string;
  downloadUrl: string;
  expiresAt: string;
  downloadedAt?: string;
}

// Tipos da Yampi
export interface YampiCheckoutData {
  cart: Cart;
  customer?: {
    name: string;
    email: string;
    phone: string;
    document?: string;
  };
  redirectUrl: string;
}

// Tipos de Depoimento
export interface Testimonial {
  id: string;
  author: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
  school?: string;
}

// Tipos de Categoria
export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}
