# Lumma — Velas Aromáticas Artesanais 🕯️

E-commerce desenvolvido em **React + TypeScript + TailwindCSS** para o Projeto Final
da disciplina Tecnologias para Interfaces de Aplicações Web (Prof. Dr. Ernani Viriato de Melo).

Projeto original em HTML/CSS/JS puro (`Lumma-main`) reestruturado como uma aplicação
React completa, com roteamento, catálogo dinâmico, busca, filtros, carrinho de compras
com gerenciamento de estado e páginas estáticas.

## 🧰 Stack utilizada

- **React 19** + **TypeScript**
- **Vite** (build e dev server)
- **TailwindCSS v4** (via plugin oficial `@tailwindcss/vite`)
- **React Router DOM** (roteamento entre páginas)
- **lucide-react** (ícones)
- **Context API** (estado global do carrinho, persistido em `localStorage`)

## 📁 Estrutura do projeto

```
lumma-react/
├── public/
│   └── imagens/          # imagens dos produtos e logo (servidas estaticamente)
├── src/
│   ├── components/       # Header, Footer, ProdutoCard (componentes reutilizáveis)
│   ├── context/          # CartContext — lógica do carrinho de compras
│   ├── data/              # produtos.json (catálogo) + produtos.ts (tipagem)
│   ├── pages/             # Home, Catalogo, DetalheProduto, Carrinho, Sobre, Contato, Privacidade
│   ├── types/             # interfaces TypeScript (Produto, ItemCarrinho)
│   ├── App.tsx            # definição das rotas
│   ├── main.tsx           # ponto de entrada
│   └── index.css          # tema (cores, fontes) e import do Tailwind
├── index.html
├── vite.config.ts
└── package.json
```

## ▶️ Como rodar localmente

```bash
# instalar dependências
npm install

# iniciar servidor de desenvolvimento
npm run dev
```

Acesse o endereço mostrado no terminal (geralmente `http://localhost:5173/lumma/`).

## 🏗️ Build de produção

```bash
npm run build      # gera a pasta dist/
npm run preview    # serve a build localmente para testar
```

## 🛍️ Funcionalidades implementadas (mapeadas às etapas do projeto)

- **Etapa 1–2** — Projeto criado em React + TypeScript, páginas principais
  estruturadas (Home, Catálogo, Detalhes, Carrinho, Sobre, Contato) e
  componentes reutilizáveis (Header, Footer, ProdutoCard).
- **Etapa 3** — Estilização com TailwindCSS, tema visual próprio da marca
  Lumma (cores, tipografia Cormorant Garamond/Sacramento), totalmente
  responsivo (mobile-first).
- **Etapa 4** — Catálogo consumido a partir de `produtos.json`, com listagem
  dinâmica, busca por palavra-chave e filtro por categoria olfativa.
- **Etapa 5** — Carrinho de compras com Context API: adicionar, remover,
  atualizar quantidades, resumo do pedido com subtotal/frete/total,
  persistido em `localStorage`.
- **Etapa 6** — Página de detalhes do produto, páginas estáticas (Sobre,
  Contato com formulário, Política de Privacidade), pronto para publicação
  no GitHub Pages.

## 🎨 Identidade visual

A paleta e tipografia do projeto original (`style.css`) foram preservadas e
ampliadas:

| Cor | Uso |
|---|---|
| `#FFF7E6` / `#FFEEC2` (cera) | fundo principal |
| `#122F51` (noite) | texto principal |
| `#114D4D` (musgo) | elementos primários / textos de destaque |
| `#6E9987` (salvia) | superfícies secundárias |
| `#4F2958` (vinho) | botões de ação (CTA) |

Tipografia: **Cormorant Garamond** (títulos), **Sacramento** (assinatura/script),
**Inter** (textos de interface, preços, botões).

O elemento de assinatura visual é o **"selo de cera"** — uma moldura circular
pontilhada usada nas fotos de produto e nos badges de categoria, remetendo à
cera derretida ao redor do pavio de uma vela.
