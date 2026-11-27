type QuantityStepperProps = {
  quantity: number
  onChange: (quantity: number) => void
  label?: string
}

/** Controle de quantidade do carrinho: menos, número e mais. */
export default function QuantityStepper({
  quantity,
  onChange,
  label = 'Quantidade',
}: QuantityStepperProps) {
  const botao =
    'flex h-[40px] w-[96px] items-center justify-center rounded border border-light-gray-2 ' +
    'bg-white text-xl text-dark-gray-2 transition-colors hover:border-primary hover:text-primary ' +
    'focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ' +
    'disabled:cursor-not-allowed disabled:border-light-gray-2 disabled:text-light-gray-2'

  return (
    <div role="group" aria-label={label} className="flex items-center justify-between gap-2">
      <button
        type="button"
        className={botao}
        onClick={() => onChange(quantity - 1)}
        disabled={quantity <= 1}
        aria-label="Diminuir quantidade"
      >
        &minus;
      </button>

      <span aria-live="polite" className="min-w-[40px] text-center text-base text-dark-gray-2">
        {quantity}
      </span>

      <button
        type="button"
        className={botao}
        onClick={() => onChange(quantity + 1)}
        aria-label="Aumentar quantidade"
      >
        +
      </button>
    </div>
  )
}
