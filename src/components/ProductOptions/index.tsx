type ProductOptionsProps = {
  /** Valores exibidos: tamanhos (["39", "40"]) ou cores (["#000", "#fff"]). */
  options: string[]
  /** "square" exibe caixas; "circle" exibe círculos de 31x31. */
  shape: 'square' | 'circle'
  /** "text" mostra o valor; "color" usa o valor como preenchimento. */
  type: 'text' | 'color'
  /** border-radius aplicado apenas quando shape é "square". */
  radius?: string
  selected?: string
  onSelect?: (option: string) => void
  /** Rótulo acessível do grupo, já que as opções sozinhas não se explicam. */
  label?: string
}

/**
 * Lista as variações de um produto (tamanhos ou cores). A opção escolhida
 * recebe uma borda de 2px na cor primary.
 */
export default function ProductOptions({
  options,
  shape,
  type,
  radius = '4px',
  selected,
  onSelect,
  label,
}: ProductOptionsProps) {
  const isCircle = shape === 'circle'

  return (
    <div role="group" aria-label={label}>
      <ul className="flex flex-wrap gap-3">
        {options.map((option) => {
          const isSelected = option === selected

          return (
            <li key={option}>
              <button
                type="button"
                onClick={() => onSelect?.(option)}
                aria-pressed={isSelected}
                aria-label={type === 'color' ? `Cor ${option}` : `Tamanho ${option}`}
                title={type === 'color' ? option : undefined}
                className={`flex cursor-pointer items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                  isCircle ? 'h-[31px] w-[31px] rounded-full' : 'h-[46px] min-w-[46px] px-3'
                } ${
                  isSelected
                    ? type === 'text'
                      ? 'border-2 border-primary bg-primary text-white'
                      : 'border-2 border-primary ring-2 ring-primary/40'
                    : 'border border-light-gray-2 hover:border-light-gray'
                } ${type === 'text' ? `text-base font-bold ${isSelected ? '' : 'text-dark-gray-2'}` : ''}`}
                style={{
                  borderRadius: isCircle ? undefined : radius,
                  backgroundColor: type === 'color' ? option : undefined,
                }}
              >
                {type === 'text' ? option : <span className="sr-only">{option}</span>}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
