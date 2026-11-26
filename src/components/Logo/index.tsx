import { Link } from 'react-router-dom'
import logoFooter from '../../assets/logo-footer.svg'
import logoHeader from '../../assets/logo-header.svg'

type LogoProps = {
  /** "header" usa a logo colorida; "footer" usa a versão branca. */
  variant?: 'header' | 'footer'
  className?: string
}

/**
 * Logomarca da aplicação, renderizada em 253x44 pixels conforme a documentação.
 * É um link para a home, por ser o comportamento esperado de uma logo de loja.
 */
export default function Logo({ variant = 'header', className = '' }: LogoProps) {
  return (
    <Link to="/" className={`inline-block ${className}`} aria-label="Digital Store, ir para a página inicial">
      <img
        src={variant === 'header' ? logoHeader : logoFooter}
        alt="Digital Store"
        width={253}
        height={44}
        className="h-auto w-[176px] lg:w-[253px]"
      />
    </Link>
  )
}
