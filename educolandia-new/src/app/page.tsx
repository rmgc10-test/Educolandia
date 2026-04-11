'use client';

import HeroSection from '@/components/HeroSection';
import ProductCard from '@/components/ProductCard';
import { Star, Truck, CreditCard, Headphones, Heart } from 'lucide-react';
import { MOCK_PRODUCTS, MOCK_TESTIMONIALS } from '@/lib/utils';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <HeroSection />

      {/* Benefícios */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              {
                icon: Truck,
                title: "Entrega Rápida",
                desc: "Para todo o Brasil",
                color: "text-primary-600",
              },
              {
                icon: CreditCard,
                title: "Pagamento Seguro",
                desc: "Via Yampi Checkout",
                color: "text-accent-600",
              },
              {
                icon: Headphones,
                title: "Suporte Dedicado",
                desc: "Para professores",
                color: "text-primary-600",
              },
              {
                icon: Heart,
                title: "Feito com Amor",
                desc: "Pensando em você",
                color: "text-accent-600",
              },
            ].map((item, index) => (
              <div key={index} className="text-center group">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gray-50 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <item.icon className={`w-8 h-8 ${item.color}`} />
                </div>
                <h3 className="font-bold text-gray-800 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Produtos em Destaque */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-accent-600 font-semibold text-sm uppercase tracking-wider">
              Nossa Coleção
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-4">
              Produtos que os Professores <span className="gradient-text">Adoram</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Materiais pedagógicos selecionados com carinho para transformar sua prática docente
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {MOCK_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/loja" className="btn-primary inline-flex items-center gap-2">
              Ver Todos os Produtos
            </Link>
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-white/80 font-semibold text-sm uppercase tracking-wider">
              Depoimentos
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
              O Que Dizem Nossos Professores
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {MOCK_TESTIMONIALS.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-colors"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-white/90 mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-xl font-bold">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold">{testimonial.author}</p>
                    <p className="text-sm text-white/70">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Blog */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-3xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                  Blog Educolândia 📚
                </h2>
                <p className="text-gray-600 mb-6">
                  Notícias, dicas e conteúdos exclusivos sobre o universo da educação. 
                  Tudo pensado para inspirar e capacitar você, professor!
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-accent-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">Notícias da educação</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-accent-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">Dicas práticas para sala de aula</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-accent-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">Entrevistas com educadores</span>
                  </li>
                </ul>
                <Link href="/blog" className="btn-secondary inline-flex items-center gap-2">
                  Ler Blog
                </Link>
              </div>
              <div className="hidden md:block">
                <div className="bg-white rounded-2xl shadow-xl p-8 transform rotate-3">
                  <div className="aspect-video bg-gradient-to-br from-primary-100 to-accent-100 rounded-xl flex items-center justify-center">
                    <span className="text-6xl">📝</span>
                  </div>
                  <div className="mt-6 space-y-4">
                    <div className="h-4 bg-gray-100 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-100 rounded w-full"></div>
                    <div className="h-4 bg-gray-100 rounded w-5/6"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Junte-se à Nossa Comunidade! 🎉
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Receba novidades, promoções exclusivas e materiais gratuitos direto no seu e-mail.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Seu melhor e-mail"
              className="flex-1 px-6 py-4 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-accent-500"
            />
            <button
              type="submit"
              className="btn-primary whitespace-nowrap"
            >
              Quero Participar
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
