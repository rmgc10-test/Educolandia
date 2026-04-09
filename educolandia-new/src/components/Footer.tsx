import Link from 'next/link';
import { BookOpen, Mail, MapPin, Phone, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter */}
      <div className="bg-gradient-to-r from-primary-600 to-accent-500 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              📧 Receba conteúdos exclusivos!
            </h3>
            <p className="text-white/90 mb-6">
              Inscreva-se na nossa newsletter e receba dicas, novidades e materiais gratuitos 
              direto no seu e-mail. Junte-se a mais de 500 professores!
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                className="flex-1 px-6 py-4 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button
                type="submit"
                className="bg-white text-primary-600 font-bold px-8 py-4 rounded-full hover:bg-gray-100 transition-colors"
              >
                Inscrever
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Sobre */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">Educolândia</span>
            </Link>
            <p className="text-gray-400 mb-6">
              A casa dos professores brasileiros. Aqui você encontra materiais pedagógicos 
              incríveis e tudo que precisa para transformar sua prática docente.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="font-bold text-lg mb-6">Loja</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/loja" className="text-gray-400 hover:text-accent-500 transition-colors">
                  Todos os Produtos
                </Link>
              </li>
              <li>
                <Link href="/loja?categoria=kits" className="text-gray-400 hover:text-accent-500 transition-colors">
                  Kits Pedagógicos
                </Link>
              </li>
              <li>
                <Link href="/loja?categoria=digitais" className="text-gray-400 hover:text-accent-500 transition-colors">
                  Produtos Digitais
                </Link>
              </li>
              <li>
                <Link href="/loja?categoria=jogos" className="text-gray-400 hover:text-accent-500 transition-colors">
                  Jogos Educativos
                </Link>
              </li>
              <li>
                <Link href="/promocoes" className="text-gray-400 hover:text-accent-500 transition-colors">
                  Promoções
                </Link>
              </li>
            </ul>
          </div>

          {/* Institucional */}
          <div>
            <h4 className="font-bold text-lg mb-6">Institucional</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/sobre" className="text-gray-400 hover:text-accent-500 transition-colors">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-400 hover:text-accent-500 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contato" className="text-gray-400 hover:text-accent-500 transition-colors">
                  Fale Conosco
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-400 hover:text-accent-500 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/professor" className="text-gray-400 hover:text-accent-500 transition-colors">
                  Área do Professor
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-bold text-lg mb-6">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-accent-500 mt-1" />
                <div>
                  <p className="text-gray-400">Email:</p>
                  <a href="mailto:contato@educolandia.com.br" className="text-white hover:text-accent-500">
                    contato@educolandia.com.br
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-accent-500 mt-1" />
                <div>
                  <p className="text-gray-400">Telefone:</p>
                  <a href="tel:+5511999999999" className="text-white hover:text-accent-500">
                    (11) 99999-9999
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent-500 mt-1" />
                <div>
                  <p className="text-gray-400">Localização:</p>
                  <p className="text-white">São Paulo, SP - Brasil</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Educolândia. Feito com ❤️ para os professores brasileiros.
            </p>
            <div className="flex gap-6 text-sm">
              <Link href="/privacidade" className="text-gray-400 hover:text-white transition-colors">
                Política de Privacidade
              </Link>
              <Link href="/termos" className="text-gray-400 hover:text-white transition-colors">
                Termos de Uso
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
