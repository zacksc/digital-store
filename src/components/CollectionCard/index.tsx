import { Link } from 'react-router-dom'

type CollectionCardProps = {
  /** Arte exportada do Figma, com o fundo azul e o título já desenhados. */
  image: string
  alt: string
  /** Texto do selo, por exemplo "30% OFF". */
  discount: string
  href: string
}

/**
 * Cartão de coleção da página inicial: a arte do Figma com o selo de desconto
 * no topo e o botão "Comprar" por cima.
 */
export default function CollectionCard({ image, alt, discount, href }: CollectionCardProps) {
  return (
    <article className="relative overflow-hidden rounded-lg bg-collection">
      <img src={image} alt={alt} loading="lazy" className="w-full object-cover" />

      <span className="absolute top-5 left-5 rounded-full bg-badge px-4 py-1.5 text-sm font-bold text-dark-gray">
        {discount}
      </span>

      <Link
        to={href}
        className="absolute bottom-5 left-5 inline-flex h-[44px] items-center justify-center rounded-lg bg-light-gray-3 px-10 text-base font-bold text-primary transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
      >
        Comprar
      </Link>
    </article>
  )
}
