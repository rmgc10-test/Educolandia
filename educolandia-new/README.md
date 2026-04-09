# 🎓 Educolândia - Nova Plataforma E-commerce

A casa dos professores brasileiros! Um e-commerce moderno, acolhedor e inspirador.

## 🚀 Tecnologias Utilizadas

- **Next.js 14** - React framework com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização moderna
- **Framer Motion** - Animações suaves
- **Zustand** - Gerenciamento de estado
- **Lucide React** - Ícones modernos

## 🎨 Identidade Visual

### Cores da Marca
- **Azul (Primary)**: `#3b82f6` - Confiança, sabedoria, profissionalismo
- **Laranja (Accent)**: `#f97316` - Energia, criatividade, calor humano

### Conceito
- Design acolhedor que faz o professor se sentir em casa
- Elementos visuais do universo educacional
- Animações sutis que dão vida ao site
- Totalmente responsivo (mobile-first)

## 📁 Estrutura do Projeto

```
src/
├── app/              # Páginas e rotas (App Router)
│   ├── layout.tsx    # Layout principal
│   └── page.tsx      # Home page
├── components/       # Componentes reutilizáveis
│   ├── Header.tsx    # Cabeçalho
│   ├── Footer.tsx    # Rodapé
│   ├── HeroSection.tsx
│   └── ProductCard.tsx
├── lib/              # Utilitários e stores
│   ├── utils.ts      # Funções utilitárias
│   └── cartStore.ts  # Estado do carrinho
├── styles/           # Estilos globais
│   └── globals.css
└── types/            # Tipos TypeScript
    └── index.ts
```

## 🛠️ Instalação e Desenvolvimento

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build de produção
npm run build

# Rodar em produção
npm start
```

## 🔗 Integração Yampi

O checkout é feito através da Yampi:
1. Usuário adiciona produtos ao carrinho
2. Ao finalizar, é redirecionado para o checkout Yampi
3. Webhook notifica o sistema após pagamento
4. Produtos digitais são liberados automaticamente

## 📦 Funcionalidades

### MVP (Fase 1)
- ✅ Home page impactante
- ✅ Catálogo de produtos
- ✅ Cards de produto com variações
- ✅ Carrinho de compras (persistente)
- ✅ Integração com Yampi (checkout)
- ✅ Design responsivo
- ✅ SEO otimizado

### Próximas Fases
- [ ] Página de produto completa
- [ ] Blog com CMS
- [ ] Área do professor (login/dashboard)
- [ ] Produtos digitais (download automático)
- [ ] Sistema de avaliações
- [ ] Jogo educativo
- [ ] Programa de fidelidade

## 🎯 Diferenciais

1. **Experiência Emocional**
   - Mensagens motivacionais
   - "Professor do Dia"
   - Celebração de datas comemorativas

2. **Comunidade**
   - Depoimentos reais
   - Newsletter engajada
   - Futuro: fórum/comentários

3. **Tecnologia**
   - Performance ultrarrápida
   - SEO nativo
   - PWA ready

## 📊 Próximos Passos

1. Adicionar mais páginas (Loja, Produto, Blog, etc.)
2. Integrar com API real de produtos
3. Configurar webhooks da Yampi
4. Implementar autenticação
5. Criar dashboard administrativo

## 💝 Feito com amor para os professores brasileiros

---

**Educolândia** © 2024 - A casa dos professores
