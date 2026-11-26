import { useId } from 'react'

type TextFieldProps = {
  label: string
  type?: 'text' | 'email' | 'password'
  placeholder: string
  required?: boolean
  value: string
  onChange: (value: string) => void
}

/** Campo de formulário com rótulo, usado nas telas de acesso. */
export default function TextField({
  label,
  type = 'text',
  placeholder,
  required = false,
  value,
  onChange,
}: TextFieldProps) {
  const id = useId()

  return (
    <div>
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
        className="h-[48px] w-full rounded-lg bg-light-gray-3 px-4 text-base text-dark-gray-2 outline-none placeholder:text-light-gray focus-visible:ring-2 focus-visible:ring-primary"
      />
    </div>
  )
}
