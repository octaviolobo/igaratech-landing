# Igaratech Landing

Landing page institucional da **Igaratech Sistemas e Desenvolvimento Ltda.**, software house do Norte do Brasil — software sob medida, automações, CRM, PDV e sistemas de gestão, com suporte 100% presencial.

**Produção:** [igaratech-landing.vercel.app](https://igaratech-landing.vercel.app)

Este projeto é independente do SEMA Capito Demo.

## Stack

- [Vite](https://vite.dev/) + [React 19](https://react.dev/) + TypeScript 5.9
- [React Router 8](https://reactrouter.com/) — cada seção tem rota própria (`/sobre`, `/servicos`, `/portfolio`, `/contato`)
- [Tailwind CSS](https://tailwindcss.com/) para estilização (tokens de cor da marca em `tailwind.config.js`)
- [GSAP](https://gsap.com/) + ScrollTrigger para animações de scroll (reveals, parallax, linha do rio)
- [Framer Motion](https://motion.dev/) para micro-interações de componente
- [Lenis](https://lenis.darkroom.engineering/) para smooth scroll global
- [@vercel/analytics](https://vercel.com/docs/analytics) para métricas de visitas
- ESLint (flat config) com TypeScript estrito

## Como rodar localmente

```bash
npm install
npm run dev
```

Outros comandos disponíveis:

```bash
npm run build     # build de produção (type-check + bundle)
npm run preview   # preview do build de produção
npm run lint      # lint com ESLint
```

## Estrutura da página

Seções em [`src/sections/`](./src/sections/), na ordem: **Hero** → **Sobre** → **Serviços** → **Portfólio** (carrossel de clientes) → **Contato**. Dados editáveis (serviços, clientes, links de navegação, contatos) ficam em [`src/data/`](./src/data/).

## Deploy

Deploy contínuo na [Vercel](https://vercel.com/): todo push na branch `main` publica automaticamente em produção. O [`vercel.json`](./vercel.json) faz o fallback de SPA (qualquer rota serve o `index.html`).

## Guia de marca

Todo o contexto de posicionamento, copy institucional, tom de voz e identidade visual está em [`docs/brand/`](./docs/brand/). Consulte esses documentos antes de escrever qualquer copy ou aplicar cores. Um resumo rápido está disponível em [`CLAUDE.md`](./CLAUDE.md) — incluindo a regra de UI: **sem cantos arredondados**.
