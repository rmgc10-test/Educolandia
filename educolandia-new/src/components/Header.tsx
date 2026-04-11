'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ShoppingCart, Menu, X, Search, User, BookOpen } from 'lucide-react';
import { useCartStore } from '@/lib/cartStore';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { itemCount } = useCartStore();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
      {/* Barra superior */}
      <div className="bg-gradient-to-r from-primary-600 to-accent-500 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <p className="hidden md:block">🎓 A casa dos professores brasileiros</p>
          <div className="flex gap-4">
            <Link href="/blog" className="hover:underline">Blog</Link>
            <Link href="/sobre" className="hover:underline">Sobre Nós</Link>
            <Link href="/contato" className="hover:underline">Contato</Link>
          </div>
        </div>
      </div>

      {/* Header principal */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center transform group-hover:rotate-12 transition-transform">
              <BookOpen className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-text">Educolândia</h1>
              <p className="text-xs text-gray-500">Para professores especiais</p>
            </div>
          </Link>

          {/* Navegação Desktop */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/loja" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Loja
            </Link>
            <Link href="/loja?categoria=kits" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Kits Pedagógicos
            </Link>
            <Link href="/loja?categoria=digitais" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Produtos Digitais
            </Link>
            <Link href="/loja?categoria=jogos" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Jogos
            </Link>
          </nav>

          {/* Ações */}
          <div className="flex items-center gap-4">
            {/* Busca */}
            <button className="hidden md:flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors">
              <Search className="w-5 h-5" />
              <span className="text-sm">Buscar</span>
            </button>

            {/* Área do Professor */}
            <Link href="/professor" className="hidden md:flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors">
              <User className="w-5 h-5" />
              <span className="text-sm">Minha Conta</span>
            </Link>

            {/* Carrinho */}
            <Link href="/carrinho" className="relative flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {itemCount}
                </span>
              )}
              <span className="hidden md:block text-sm">Carrinho</span>
            </Link>

            {/* Menu Mobile */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-gray-600 hover:text-primary-600"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t pt-4 animate-fade-in">
            <nav className="flex flex-col gap-4">
              <Link href="/loja" className="text-gray-700 hover:text-primary-600 font-medium">
                Loja
              </Link>
              <Link href="/loja?categoria=kits" className="text-gray-700 hover:text-primary-600 font-medium">
                Kits Pedagógicos
              </Link>
              <Link href="/loja?categoria=digitais" className="text-gray-700 hover:text-primary-600 font-medium">
                Produtos Digitais
              </Link>
              <Link href="/loja?categoria=jogos" className="text-gray-700 hover:text-primary-600 font-medium">
                Jogos
              </Link>
              <Link href="/blog" className="text-gray-700 hover:text-primary-600 font-medium">
                Blog
              </Link>
              <Link href="/professor" className="text-gray-700 hover:text-primary-600 font-medium">
                Minha Conta
              </Link>
              <Link href="/contato" className="text-gray-700 hover:text-primary-600 font-medium">
                Contato
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
