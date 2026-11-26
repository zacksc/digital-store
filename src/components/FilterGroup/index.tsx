import { useId } from 'react'
import type { FilterOption } from '../../types'

type FilterGroupProps = {
  title: string
  /** "checkbox" permite várias escolhas; "radio" permite apenas uma. */
  inputType: 'checkbox' | 'radio'
  options: FilterOption[]
  /** Valores atualmente marcados. */
  selected: string[]
  onChange: (value: string) => void
}

/**
 * Grupo de filtros da página de listagem. O `value` de cada opção é opcional;
 * quando não existir, o próprio texto é usado como valor.
 */
export default function FilterGroup({
  title,
  inputType,
  options,
  selected,
  onChange,
}: FilterGroupProps) {
  const groupId = useId()

  return (
    <fieldset className="border-0 p-0">
      <legend className="mb-3 text-sm font-bold text-dark-gray-2">{title}</legend>

      <div className="flex flex-col gap-3">
        {options.map((option) => {
          const value = option.value ?? option.text
          const inputId = `${groupId}-${value}`

          return (
            <div key={value} className="flex items-center gap-3">
              <input
                id={inputId}
                type={inputType}
                name={inputType === 'radio' ? groupId : undefined}
                value={value}
                checked={selected.includes(value)}
                onChange={() => onChange(value)}
                className="h-[22px] w-[22px] shrink-0 cursor-pointer accent-primary"
              />
              <label htmlFor={inputId} className="cursor-pointer text-base text-dark-gray-2">
                {option.text}
              </label>
            </div>
          )
        })}
      </div>
    </fieldset>
  )
}
