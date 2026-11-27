import { Link } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'
import { formatPrice } from '../../utils/format'

type CartMenuProps = {
  /** Fecha o mini-carrinho depois de navegar ou esvaziar. */
  onClose: () => void
}

/** Mini-carrinho aberto pelo ícone do cabeçalho. */
export default function CartMenu({ onClose }: CartMenuProps) {
  const { items, subtotal, clear } = useStore()

  return (
    <div className="w-full rounded-lg bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.12)]">
      <h2 className="text-lg font-bold text-dark-gray-2">Meu Carrinho</h2>
      <hr className="mt-4 border-light-gray-2" />

      {items.length === 0 ? (
        <p className="py-8 text-center text-base text-dark-gray-3">Seu carrinho está vazio.</p>
      ) : (
        <ul className="max-h-[320px] overflow-y-auto">
          {items.map((item) => (
            <li key={item.key} className="flex gap-4 border-b border-light-gray-2 py-4 last:border-0">
              <img
                src={item.image}
                alt=""
                aria-hidden="true"
                width={60}
                height={60}
                className="h-[60px] w-[60px] shrink-0 rounded bg-secondary/40 object-contain"
              />
              <div className="min-w-0">
                <p className="text-base font-bold text-dark-gray-2">{item.name}</p>
                <p className="mt-2 flex flex-wrap items-baseline gap-2">
                  <span className="text-base font-bold text-dark-gray-2">
                    {formatPrice((item.priceDiscount ?? item.price) * item.quantity)}
                  </span>
                  {item.priceDiscount !== undefined && (
                    <span className="text-sm text-light-gray-2 line-through">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <hr className="border-light-gray-2" />

      <p className="mt-6 flex items-center justify-between">
        <span className="text-base font-bold text-dark-gray-2">Valor total:</span>
        <span className="text-lg font-bold text-primary">{formatPrice(subtotal)}</span>
      </p>

      <div className="mt-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            clear()
            onClose()
          }}
          className="rounded text-base text-dark-gray-2 underline transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          Esvaziar
        </button>

        <Link
          to="/carrinho"
          onClick={onClose}
          className="inline-flex h-[48px] items-center justify-center rounded-lg bg-primary px-6 text-base font-bold text-white transition-colors hover:bg-tertiary focus-visible:ring-2 focus-visible:ring-dark-gray focus-visible:outline-none"
        >
          Ver Carrinho
        </Link>
      </div>
    </div>
  )
}
