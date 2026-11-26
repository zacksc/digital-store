import { Link } from 'react-router-dom'

type Category = {
  label: string
  /** Caminho do ícone desenhado em SVG. */
  path: string
  filter: string
}

const CATEGORIES: Category[] = [
  {
    label: 'Camisetas',
    filter: 'camiseta',
    path: 'M8 5 4 7v4h3v8h10v-8h3V7l-4-2a3 3 0 0 1-6 0Z',
  },
  {
    label: 'Calças',
    filter: 'calca',
    path: 'M8 3h8l1 18h-4l-1-8-1 8H7L8 3Z',
  },
  {
    label: 'Bonés',
    filter: 'bone',
    path: 'M4 15a8 8 0 0 1 16 0v1H3a1 1 0 0 1 1-1Zm16 0h1a1 1 0 0 1 0 2h-1Z',
  },
  {
    label: 'Headphones',
    filter: 'headphone',
    path: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H6a2 2 0 0 1-2-2Zm16 0h-3v6h1a2 2 0 0 0 2-2Z',
  },
  {
    label: 'Tênis',
    filter: 'tenis',
    path: 'M3 16h11l5 2h2v2H3Zm0 0V9h4l3 3 4 1v3Z',
  },
]

/**
 * Atalhos circulares para as categorias da loja, exibidos na página inicial.
 */
export default function CategoryCircles() {
  return (
    <ul className="flex flex-wrap items-start justify-center gap-6 lg:gap-12">
      {CATEGORIES.map((category) => (
        <li key={category.label}>
          <Link
            to={`/produtos?filter=${category.filter}`}
            className="group flex w-20 flex-col items-center gap-3 rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            <span className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-white shadow-sm transition-colors group-hover:bg-primary/10">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-primary"
              >
                <path
                  d={category.path}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="text-center text-xs text-dark-gray-2">{category.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
