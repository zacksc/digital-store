import { Link } from 'react-router-dom'
import bones from '../../assets/categorias/bones.png'
import calcas from '../../assets/categorias/calcas.png'
import camisetas from '../../assets/categorias/camisetas.png'
import headphones from '../../assets/categorias/headphones.png'
import tenis from '../../assets/categorias/tenis.png'

type Category = {
  label: string
  icon: string
  filter: string
}

/* Ícones exportados do arquivo do Figma. */
const CATEGORIES: Category[] = [
  { label: 'Camisetas', icon: camisetas, filter: 'camiseta' },
  { label: 'Calças', icon: calcas, filter: 'calca' },
  { label: 'Bonés', icon: bones, filter: 'bone' },
  { label: 'Headphones', icon: headphones, filter: 'headphone' },
  { label: 'Tênis', icon: tenis, filter: 'tenis' },
]

/** Atalhos circulares para as categorias da loja, exibidos na página inicial. */
export default function CategoryCircles() {
  return (
    <ul className="flex flex-wrap items-start justify-center gap-6 lg:gap-12">
      {CATEGORIES.map((category) => (
        <li key={category.label}>
          <Link
            to={`/produtos?filter=${category.filter}`}
            className="group flex w-[104px] flex-col items-center gap-3 rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            <span className="flex h-[104px] w-[104px] items-center justify-center overflow-hidden rounded-full bg-white transition-shadow group-hover:shadow-md">
              <img src={category.icon} alt="" aria-hidden="true" width={64} height={64} />
            </span>
            <span className="text-center text-xs text-dark-gray-2">{category.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
