import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { SectionLink } from '../../types'

type SectionProps = {
  title: string
  /** Posição do título. Quando omitida, assume "left". */
  titleAlign?: 'left' | 'center'
  /** Link opcional exibido à direita, alinhado verticalmente com o título. */
  link?: SectionLink
  children: ReactNode
  className?: string
}

/**
 * Padroniza as seções das páginas: título, link opcional e conteúdo livre.
 * Usada para coleções, listagens de produtos e qualquer bloco com título.
 */
export default function Section({
  title,
  titleAlign = 'left',
  link,
  children,
  className = '',
}: SectionProps) {
  const isCentered = titleAlign === 'center'

  return (
    <section className={`w-full ${className}`}>
      <div
        className={`mb-6 flex items-center gap-4 ${
          isCentered ? 'justify-center' : 'justify-between'
        }`}
      >
        <h2 className={`text-2xl font-bold text-dark-gray-2 ${isCentered ? 'text-center' : ''}`}>
          {title}
        </h2>

        {link && (
          <Link
            to={link.href}
            className="text-lg text-primary underline transition-colors hover:text-tertiary"
          >
            {link.text}
          </Link>
        )}
      </div>

      {children}
    </section>
  )
}
