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
      {/* No celular o título fica sempre à esquerda; a partir de `lg` o
          alinhamento central do desktop volta a valer. */}
      <div
        className={`mb-6 flex items-center justify-between gap-4 ${
          isCentered ? 'lg:justify-center' : ''
        }`}
      >
        <h2
          className={`text-lg font-bold text-dark-gray-2 lg:text-2xl ${
            isCentered ? 'lg:text-center' : ''
          }`}
        >
          {title}
        </h2>

        {link && (
          <Link
            to={link.href}
            className="flex shrink-0 items-center gap-2 text-base text-primary transition-colors hover:text-tertiary lg:text-lg"
          >
            {link.text}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 12h15m0 0-5.5-5.5M19 12l-5.5 5.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        )}
      </div>

      {children}
    </section>
  )
}
