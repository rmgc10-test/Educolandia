import { Cart, CartItem, Product, ProductVariant } from '@/types';

// Formatar preço em Reais
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(price);
}

// Calcular total do carrinho
export function calculateCartTotal(items: CartItem[]): number {
  return items.reduce((total, item) => {
    return total + item.variant.price * item.quantity;
  }, 0);
}

// Adicionar item ao carrinho
export function addToCart(
  cart: Cart,
  product: Product,
  variant: ProductVariant,
  quantity: number = 1
): Cart {
  const existingItemIndex = cart.items.findIndex(
    (item) => item.product.id === product.id && item.variant.id === variant.id
  );

  let newItems: CartItem[];

  if (existingItemIndex >= 0) {
    newItems = cart.items.map((item, index) =>
      index === existingItemIndex
        ? { ...item, quantity: item.quantity + quantity }
        : item
    );
  } else {
    newItems = [...cart.items, { product, variant, quantity }];
  }

  return {
    items: newItems,
    total: calculateCartTotal(newItems),
    itemCount: newItems.reduce((acc, item) => acc + item.quantity, 0),
  };
}

// Remover item do carrinho
export function removeFromCart(cart: Cart, productId: string, variantId: string): Cart {
  const newItems = cart.items.filter(
    (item) => item.product.id !== productId || item.variant.id !== variantId
  );

  return {
    items: newItems,
    total: calculateCartTotal(newItems),
    itemCount: newItems.reduce((acc, item) => acc + item.quantity, 0),
  };
}

// Atualizar quantidade
export function updateCartItemQuantity(
  cart: Cart,
  productId: string,
  variantId: string,
  quantity: number
): Cart {
  if (quantity <= 0) {
    return removeFromCart(cart, productId, variantId);
  }

  const newItems = cart.items.map((item) =>
    item.product.id === productId && item.variant.id === variantId
      ? { ...item, quantity }
      : item
  );

  return {
    items: newItems,
    total: calculateCartTotal(newItems),
    itemCount: newItems.reduce((acc, item) => acc + item.quantity, 0),
  };
}

// Gerar URL de checkout Yampi
export function generateYampiCheckoutUrl(cart: Cart, customerData?: any): string {
  const baseUrl = 'https://checkout.yampi.com.br';
  const params = new URLSearchParams({
    cart: JSON.stringify(cart),
    ...(customerData && { customer: JSON.stringify(customerData) }),
  });

  return `${baseUrl}?${params.toString()}`;
}

// Slugify para URLs amigáveis
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

// Calcular tempo de leitura
export function calculateReadTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
}

// Dados mockados para desenvolvimento
export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Kit Pedagógico Completo',
    slug: 'kit-pedagogico-completo',
    description: 'Kit completo com materiais pedagógicos para educação infantil.',
    price: 149.90,
    compareAtPrice: 199.90,
    images: ['/images/products/kit-pedagogico.jpg'],
    category: 'Kits Pedagógicos',
    tags: ['educação infantil', 'material didático', 'kit'],
    variants: [
      { id: '1a', name: 'Padrão', price: 149.90, sku: 'KIT-001', inventory: 50 },
      { id: '1b', name: 'Premium', price: 199.90, sku: 'KIT-002', inventory: 30 },
    ],
    isDigital: false,
    rating: 4.8,
    reviewCount: 124,
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Plano de Aula - Alfabetização',
    slug: 'plano-aula-alfabetizacao',
    description: 'Plano de aula completo para alfabetização com atividades práticas.',
    price: 29.90,
    images: ['/images/products/plano-aula.jpg'],
    category: 'Produtos Digitais',
    tags: ['alfabetização', 'plano de aula', 'digital'],
    variants: [
      { id: '2a', name: 'Download Digital', price: 29.90, sku: 'DIG-001', inventory: 999 },
    ],
    isDigital: true,
    downloadUrl: '/downloads/plano-aula.pdf',
    rating: 4.9,
    reviewCount: 87,
    createdAt: '2024-02-01',
  },
  {
    id: '3',
    name: 'Jogo Educativo - Matemática Divertida',
    slug: 'jogo-matematica-divertida',
    description: 'Jogo educativo para ensinar matemática de forma lúdica.',
    price: 79.90,
    compareAtPrice: 99.90,
    images: ['/images/products/jogo-matematica.jpg'],
    category: 'Jogos Educativos',
    tags: ['matemática', 'jogo', 'lúdico'],
    variants: [
      { id: '3a', name: 'Tamanho Único', price: 79.90, sku: 'JOG-001', inventory: 40 },
    ],
    isDigital: false,
    rating: 4.7,
    reviewCount: 56,
    createdAt: '2024-01-20',
  },
];

export const MOCK_TESTIMONIALS = [
  {
    id: '1',
    author: 'Maria Silva',
    role: 'Professora de Educação Infantil',
    avatar: '/images/avatars/maria.jpg',
    content: 'A Educolândia transformou minha prática pedagógica! Os materiais são incríveis e meus alunos adoram.',
    rating: 5,
    school: 'Escola Municipal Criança Feliz',
  },
  {
    id: '2',
    author: 'João Santos',
    role: 'Professor de Matemática',
    avatar: '/images/avatars/joao.jpg',
    content: 'Finalmente encontrei materiais de qualidade que realmente fazem diferença na sala de aula.',
    rating: 5,
    school: 'Colégio Estadual São Paulo',
  },
  {
    id: '3',
    author: 'Ana Costa',
    role: 'Coordenadora Pedagógica',
    avatar: '/images/avatars/ana.jpg',
    content: 'Recomendo para todos os professores da nossa rede. Qualidade excepcional!',
    rating: 5,
    school: 'Rede Municipal de Ensino',
  },
];
