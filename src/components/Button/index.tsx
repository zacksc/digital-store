import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

/** Variações desenhadas na prancha "Buttons" do Figma. */
export type ButtonVariant = 'primary' | 'tertiary' | 'secondary' | 'outline' | 'warning'

type CommonProps = {
  variant?: ButtonVariant
  /** Ocupa toda a largura disponível. */
  full?: boolean
  children: ReactNode
  className?: string
}

type ButtonProps = CommonProps & {
  type?: 'button' | 'submit'
  disabled?: boolean
  onClick?: () => void
  to?: never
}

type LinkProps = CommonProps & {
  /** Quando informado, o botão vira um link interno. */
  to: string
}

const BASE =
  'inline-flex h-[48px] items-center justify-center gap-2 rounded-lg px-8 text-base font-bold ' +
  'transition-colors focus-visible:ring-2 focus-visible:ring-dark-gray focus-visible:outline-none ' +
  'disabled:cursor-not-allowed disabled:bg-light-gray-2 disabled:text-light-gray'

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white hover:bg-tertiary',
  tertiary: 'bg-tertiary text-white hover:bg-primary',
  secondary: 'bg-secondary text-white hover:brightness-95',
  outline: 'border border-primary bg-white text-primary hover:bg-light-gray-3',
  warning: 'bg-warning text-white hover:brightness-95',
}

function classes({ variant = 'primary', full, className = '' }: CommonProps): string {
  return `${BASE} ${VARIANTS[variant]} ${full ? 'w-full' : ''} ${className}`
}

/** Botão padrão da loja, nas variações de cor desenhadas no Figma. */
export default function Button(props: ButtonProps | LinkProps) {
  if ('to' in props && props.to) {
    const { to, children } = props
    return (
      <Link to={to} className={classes(props)}>
        {children}
      </Link>
    )
  }

  const { type = 'button', disabled, onClick, children } = props as ButtonProps

  return (
    <button type={type} disabled={disabled} onClick={onClick} className={classes(props)}>
      {children}
    </button>
  )
}
