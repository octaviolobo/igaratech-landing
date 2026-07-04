/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Tokens extraídos de docs/brand/05-brief-criativo.md — não usar nomes genéricos (primary/secondary).
        'rio-noturno': '#0B0F10', // fundo principal, headlines, backgrounds escuros
        'areia-clara': '#F4F2EE', // texto sobre fundo escuro, backgrounds claros
        'petroleo-igarape': '#11565A', // acento único — CTAs, destaques (máx. ~20% de área)
        'petroleo-claro': '#4FA8A5', // hover states, ícones secundários, gradientes suaves
        'grafite-pedra': '#43494A', // textos secundários, bordas, elementos neutros
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
