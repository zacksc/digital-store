import { useId } from 'react'

type FormFieldProps = {
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
  type?: 'text' | 'email' | 'tel'
  required?: boolean
  /** Ocupa as duas colunas da grade no desktop. */
  wide?: boolean
}

/**
 * Campo dos formulários de cadastro e de finalização da compra: rótulo em
 * negrito acima e caixa cinza clara, como nas telas do Figma.
 */
export default function FormField({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  required = false,
  wide = false,
}: FormFieldProps) {
  const id = useId()

  return (
    <div className={wide ? 'lg:col-span-2' : ''}>
      <label htmlFor={id} className="mb-2 block text-sm font-bold text-dark-gray-2">
        {label} {required && <span aria-hidden="true">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="h-[48px] w-full rounded bg-light-gray-3 px-4 text-base text-dark-gray-2 outline-none placeholder:text-light-gray focus-visible:ring-2 focus-visible:ring-primary"
      />
    </div>
  )
}
