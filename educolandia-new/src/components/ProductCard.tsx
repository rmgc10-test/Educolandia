'use client';

import { motion } from 'framer-motion';
import { Star, ShoppingCart, Download, Eye } from 'lucide-react';
import Link from 'next/link';
import { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useCartStore } from '@/lib/cartStore';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    const variant = product.variants[0];
    addItem(product, variant, 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="group bg-white rounded-2xl shadow-md overflow-hidden card-hover border border-gray-100"
    >
      {/* Imagem do Produto */}
      <Link href={`/produto/${product.slug}`} className="relative block overflow-hidden">
        <div className="aspect-square bg-gradient-to-br from-primary-50 to-accent-50 flex items-center justify-center">
          {product.images[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="text-center p-8">
              <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-primary-200 to-accent-200 rounded-full flex items-center justify-center">
                {product.isDigital ? (
                  <Download className="w-12 h-12 text-primary-600" />
                ) : (
                  <Eye className="w-12 h-12 text-accent-600" />
                )}
              </div>
            </div>
          )}
        </div>

        {/* Badge de Digital */}
        {product.isDigital && (
          <span className="absolute top-3 left-3 bg-primary-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            📦 Digital
          </span>
        )}

        {/* Badge de Desconto */}
        {product.compareAtPrice && (
          <span className="absolute top-3 right-3 bg-accent-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            -{Math.round((1 - product.price / product.compareAtPrice) * 100)}%
          </span>
        )}

        {/* Overlay com ações */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <Link
            href={`/produto/${product.slug}`}
            className="bg-white text-gray-800 p-3 rounded-full hover:bg-primary-500 hover:text-white transition-colors"
            title="Ver detalhes"
          >
            <Eye className="w-5 h-5" />
          </Link>
          <button
            onClick={handleAddToCart}
            className="bg-accent-500 text-white p-3 rounded-full hover:bg-accent-600 transition-colors"
            title="Adicionar ao carrinho"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </Link>

      {/* Informações do Produto */}
      <div className="p-5">
        {/* Categoria */}
        <p className="text-xs text-primary-600 font-semibold uppercase tracking-wide mb-2">
          {product.category}
        </p>

        {/* Nome */}
        <Link href={`/produto/${product.slug}`}>
          <h3 className="font-bold text-gray-800 text-lg mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Descrição curta */}
        <p className="text-sm text-gray-500 mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Avaliação */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? 'text-accent-500 fill-accent-500'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">
            ({product.reviewCount})
          </span>
        </div>

        {/* Preço */}
        <div className="flex items-center gap-3">
          {product.compareAtPrice && (
            <span className="text-sm text-gray-400 line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
          <span className="text-2xl font-bold text-primary-600">
            {formatPrice(product.price)}
          </span>
        </div>

        {/* Botão de Compra */}
        <button
          onClick={handleAddToCart}
          className="mt-4 w-full btn-primary py-3 text-sm font-semibold flex items-center justify-center gap-2"
        >
          <ShoppingCart className="w-4 h-4" />
          Adicionar ao Carrinho
        </button>

        {/* Variantes */}
        {product.variants.length > 1 && (
          <p className="text-xs text-gray-500 mt-3 text-center">
            {product.variants.length} opções disponíveis
          </p>
        )}
      </div>
    </motion.div>
  );
}
