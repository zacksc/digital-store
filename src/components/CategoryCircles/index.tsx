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
  /* No celular a faixa rola na horizontal, como no Figma. */
  return (
    <ul className="sem-barra -mx-4 flex items-start gap-6 overflow-x-auto px-4 lg:mx-0 lg:flex-wrap lg:justify-center lg:gap-12 lg:overflow-visible lg:px-0">
      {CATEGORIES.map((category) => (
        <li key={category.label} className="shrink-0">
          <Link
            to={`/produtos?filter=${category.filter}`}
            className="group flex w-[104px] shrink-0 flex-col items-center gap-3 rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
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
