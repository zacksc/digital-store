import type { ReactNode } from 'react'
import starIcon from '../../assets/star-icon.svg'
import { formatPrice } from '../../utils/format'

type BuyBoxProps = {
  name: string
  reference: string
  /** Linha de meta do Figma: "Categoria | Marca | REF: 000". */
  category?: string
  brand?: string
  /** Nota média do produto, exibida na caixa amarela. */
  stars: number
  /** Quantidade de avaliações recebidas. */
  rating: number
  price: number
  /** Quando informado, `price` vira texto pequeno e riscado. */
  priceDiscount?: number
  description: string
  /** Variações do produto, normalmente <ProductOptions />. */
  children?: ReactNode
  /** Ação do botão COMPRAR. */
  onBuy?: () => void
}

/**
 * Caixa de compra: reúne as informações objetivas do produto e o call to action.
 */
export default function BuyBox({
  name,
  reference,
  category,
  brand,
  stars,
  rating,
  price,
  priceDiscount,
  description,
  children,
  onBuy,
}: BuyBoxProps) {
  const hasDiscount = priceDiscount !== undefined

  return (
    <div className="w-full">
      <h1 className="text-[32px] leading-tight font-bold text-dark-gray">{name}</h1>
      <p className="mt-2 text-xs text-dark-gray-3">
        {[category, brand, reference].filter(Boolean).join(' | ')}
      </p>

      <div className="mt-4 flex items-center gap-3">
        {/* Cinco estrelas preenchidas proporcionalmente à nota. */}
        <span className="flex items-center gap-0.5" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((position) => (
            <img
              key={position}
              src={starIcon}
              alt=""
              width={16}
              height={16}
              className={position <= Math.round(stars) ? 'opacity-100' : 'opacity-25'}
            />
          ))}
        </span>
        <span className="flex items-center gap-1 rounded bg-warning px-2 py-1 text-sm font-bold text-white">
          {stars.toFixed(1)}
          <img src={starIcon} alt="" aria-hidden="true" width={14} height={14} />
        </span>
        <span className="text-sm text-light-gray">({rating} avaliações)</span>
      </div>

      <div className="mt-6 flex items-center gap-3">
        {hasDiscount ? (
          <>
            <span className="text-[32px] font-bold text-dark-gray-2">
              {formatPrice(priceDiscount)}
            </span>
            <span className="text-base text-light-gray-2 line-through">{formatPrice(price)}</span>
          </>
        ) : (
          <span className="text-[32px] font-bold text-dark-gray-2">{formatPrice(price)}</span>
        )}
      </div>

      <h2 className="mt-8 text-base font-bold text-dark-gray-2">Descrição do produto</h2>
      <p className="mt-2 text-sm leading-relaxed text-dark-gray-2">{description}</p>

      {children && <div className="mt-8 flex flex-col gap-6">{children}</div>}

      <button
        type="button"
        onClick={onBuy}
        className="mt-8 h-[60px] w-full rounded bg-warning lg:max-w-[220px] text-base font-bold text-white transition-colors hover:brightness-95 focus-visible:ring-2 focus-visible:ring-dark-gray focus-visible:outline-none"
      >
        COMPRAR
      </button>
    </div>
  )
}
