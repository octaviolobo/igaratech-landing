# CLAUDE.md — Igaratech Landing

Landing page institucional da **Igaratech Sistemas e Desenvolvimento Ltda.** Projeto novo e independente — não confundir com o SEMA Capito Demo.

> **Guia de marca completo em `docs/brand/`. Consulte antes de escrever qualquer copy ou aplicar cores.**

## Stack Técnica

- Vite + React 19 + TypeScript 5.9
- Tailwind CSS para estilização
- GSAP + ScrollTrigger para animações ativadas por scroll (parallax, reveals, seções que prendem a tela)
- Framer Motion para micro-interações de componente (hover, menus, transições pontuais)
- Lenis para smooth scroll global
- ESLint (flat config, `typescript-eslint` strict) com as convenções abaixo

## Paleta de Cores (docs/brand/05-brief-criativo.md)

Tokens semânticos configurados em `tailwind.config.js` — nunca usar `primary`/`secondary`.

| Token Tailwind | Nome | Hex | Uso |
|---|---|---|---|
| `rio-noturno` | Preto rio-noturno | `#0B0F10` | Fundo principal, headlines, backgrounds escuros |
| `areia-clara` | Areia clara | `#F4F2EE` | Texto sobre fundo escuro, backgrounds claros |
| `petroleo-igarape` | Petróleo igarapé | `#11565A` | Acento único — CTAs, destaques (máx. ~20% de área) |
| `petroleo-claro` | Petróleo claro | `#4FA8A5` | Hover states, ícones secundários, gradientes suaves |
| `grafite-pedra` | Grafite pedra | `#43494A` | Textos secundários, bordas, elementos neutros |

Regra de ouro: o acento `petroleo-igarape` deve ser usado com parcimônia. O contraste entre `rio-noturno` e `areia-clara` é a base de tudo.

## Tom de Voz

**Adjetivos-guia:** Claro · Sólido · Próximo · Direto · Competente

Confiante sem ser arrogante. Evitar jargão de startup, linguagem corporativa vazia e entusiasmo excessivo. Ver detalhes em `docs/brand/03-plataforma-de-marca.md`.

## Tagline Principal

> "Tecnologia que flui até o Norte do Brasil."

## Regras de UI (obrigatórias)

- **PROIBIDO cantos arredondados.** Nunca usar `rounded-*` / `border-radius`. Todas as formas (botões, cards, badges, inputs, imagens) têm cantos retos. Decisão permanente do usuário.
- Referências visuais: XP Investimentos, C6 Bank, Apple — minimalismo sofisticado, muito espaço em branco, tipografia grande e leve com ênfase pontual em peso maior.
- Headlines em peso leve (300/400) com trecho de ênfase em semibold; corpo em regular.
- Micro-interações de 150–300ms; animações de scroll sutis (reveals, parallax leve), sempre respeitando `prefers-reduced-motion`.

## Convenções de Código

- Componentes em PascalCase, hooks/funções em camelCase, CSS em kebab-case
- TypeScript estrito, sem uso de `any`
- Componentes funcionais com hooks, sem classes
- Sem `console.log` deixado em código final
- Cada seção da landing page como componente isolado e reutilizável em `src/sections/`

## Estrutura de Pastas

```
src/
├── assets/        # imagens e ícones
├── components/
│   ├── ui/        # botões, badges, elementos atômicos reutilizáveis
│   └── layout/    # header, footer, containers
├── sections/      # Hero.tsx, Servicos.tsx, Sobre.tsx, Contato.tsx etc — um arquivo por seção
├── hooks/         # hooks customizados, ex: useScrollAnimation
├── styles/        # estilos globais e tokens de cor
└── lib/           # configuração de GSAP, Lenis (setup/inicialização)
```
