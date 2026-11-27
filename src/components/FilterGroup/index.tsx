import { useId } from 'react'
import type { FilterOption } from '../../types'
import Choice from '../Choice'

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
      <legend className="mb-3 text-base font-bold text-dark-gray-2">{title}</legend>

      <div className="flex flex-col gap-3">
        {options.map((option) => {
          const value = option.value ?? option.text

          return (
            <Choice
              key={value}
              type={inputType}
              name={inputType === 'radio' ? groupId : undefined}
              value={value}
              checked={selected.includes(value)}
              onChange={() => onChange(value)}
            >
              {option.text}
            </Choice>
          )
        })}
      </div>
    </fieldset>
  )
}
