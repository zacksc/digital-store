import { Link } from 'react-router-dom'
import { formatPrice } from '../../utils/format'

type ProductCardProps = {
  image: string
  name: string
  price: number
  /** Quando informado, `price` passa a ser exibido riscado e em cinza. */
  priceDiscount?: number
  /** Categoria exibida em cinza acima do nome. */
  category?: string
  /** Opcional: torna o cartão clicável, levando para /product/:id. */
  id?: string
}

/** Percentual de desconto arredondado, para o selo do canto da imagem. */
function discountPercent(price: number, priceDiscount: number): number {
  return Math.round((1 - priceDiscount / price) * 100)
}

/**
 * Cartão com as informações principais de um produto: imagem, nome, preço e
 * preço com desconto.
 */
export default function ProductCard({
  image,
  name,
  price,
  priceDiscount,
  category = 'Tênis',
  id,
}: ProductCardProps) {
  const hasDiscount = priceDiscount !== undefined

  const content = (
    <>
      <div className="relative overflow-hidden rounded bg-white">
        {hasDiscount && (
          <span className="absolute top-3 left-3 z-10 rounded-full bg-badge px-4 py-1.5 text-xs font-bold text-dark-gray">
            {discountPercent(price, priceDiscount)}% OFF
          </span>
        )}

        <img
          src={image}
          alt={name}
          width={292}
          height={321}
          loading="lazy"
          className="aspect-[292/321] w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <p className="mt-4 text-xs text-light-gray">{category}</p>
      <h3 className="mt-1 text-base text-dark-gray-2">{name}</h3>

      <p className="mt-2 flex items-center gap-2">
        <span
          className={
            hasDiscount
              ? 'text-sm text-light-gray line-through lg:text-base'
              : 'text-lg font-bold text-dark-gray lg:text-2xl'
          }
        >
          {formatPrice(price)}
        </span>

        {hasDiscount && (
          <span className="text-lg font-bold text-dark-gray lg:text-2xl">
            {formatPrice(priceDiscount)}
          </span>
        )}
      </p>
    </>
  )

  if (!id) {
    return <article className="group">{content}</article>
  }

  return (
    <article className="group">
      <Link
        to={`/product/${id}`}
        className="block rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
      >
        {content}
      </Link>
    </article>
  )
}
