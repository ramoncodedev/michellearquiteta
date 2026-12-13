// Títulos, descrições e imagens de compartilhamento por rota.
// Usado no navegador (useSeo) e no build (vite.config.js).
import { PROJECTS } from './projects.js'

const BRAND = 'Michelle Padilha Arquitetura'

export const ROUTES = [
  {
    path: '/',
    title: `${BRAND} | Arquiteta em Recife`,
    description: 'Arquitetura residencial e comercial, construção, ambientação e consultoria em Recife. Projetos pensados para você, por Michelle Padilha.',
    image: '/og-image.jpg',
  },
  {
    path: '/projetos',
    title: `Projetos | ${BRAND}`,
    description: 'Projetos residenciais, comerciais e de mostra assinados por Michelle Padilha em Recife e Pernambuco.',
    image: '/og-image.jpg',
  },
  ...PROJECTS.map((p) => ({
    path: `/projetos/${p.slug}`,
    title: `${p.title} | ${BRAND}`,
    description: p.summary,
    image: `/og/${p.slug}.jpg`,
  })),
]

export const NOT_FOUND = { title: `Página não encontrada | ${BRAND}`, description: 'Esta página não existe.', image: '/og-image.jpg' }

export const metaFor = (path) => ROUTES.find((r) => r.path === path)
