import type { ReactNode } from 'react'

type CardProps = {
  /** Título em caixa alta separado por uma linha, como nas telas do carrinho. */
  title?: string
  /** Conteúdo opcional alinhado à direita do título (ex.: o link "Editar"). */
  action?: ReactNode
  children: ReactNode
  className?: string
}

/**
 * Caixa branca com cantos arredondados usada nas páginas internas
 * (carrinho, finalizar compra, meus pedidos e minhas informações).
 */
export default function Card({ title, action, children, className = '' }: CardProps) {
  return (
    <section className={`rounded-lg bg-white p-6 lg:p-8 ${className}`}>
      {title && (
        <>
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-bold tracking-wide text-dark-gray-2">{title}</h2>
            {action}
          </div>
          <hr className="mt-4 mb-6 border-light-gray-2" />
        </>
      )}
      {children}
    </section>
  )
}
