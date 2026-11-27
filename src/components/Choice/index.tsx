import { useId } from 'react'
import type { ReactNode } from 'react'

type ChoiceProps = {
  type: 'checkbox' | 'radio'
  /** Nome do grupo, obrigatório para que os rádios funcionem em conjunto. */
  name?: string
  value?: string
  checked: boolean
  onChange: () => void
  children: ReactNode
  className?: string
}

/**
 * Caixa de seleção e botão de rádio desenhados no Figma: quadrado rosa com o
 * sinal de confirmação em branco e círculo rosa com o ponto no meio.
 * O input nativo continua existindo, só que invisível, para manter o
 * comportamento de teclado e de leitor de tela.
 */
export default function Choice({
  type,
  name,
  value,
  checked,
  onChange,
  children,
  className = '',
}: ChoiceProps) {
  const id = useId()
  const isRadio = type === 'radio'

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="relative flex h-[22px] w-[22px] shrink-0 items-center justify-center">
        <input
          id={id}
          type={type}
          name={name}
          value={value}
          checked={checked}
          onChange={onChange}
          className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none flex h-[22px] w-[22px] items-center justify-center border-2 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2 ${
            isRadio ? 'rounded-full' : 'rounded'
          } ${
            checked
              ? isRadio
                ? 'border-primary bg-white'
                : 'border-primary bg-primary'
              : 'border-dark-gray-2 bg-white'
          }`}
        >
          {checked &&
            (isRadio ? (
              <span className="h-[12px] w-[12px] rounded-full bg-primary" />
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M2 7.5 5.5 11 12 3.5"
                  stroke="#fff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ))}
        </span>
      </span>

      <label htmlFor={id} className="cursor-pointer text-base text-dark-gray-2">
        {children}
      </label>
    </div>
  )
}
