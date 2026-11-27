import type { ReactNode } from 'react'
import Footer from '../../components/Footer'
import Header from '../../components/Header'

type LayoutProps = {
  children: ReactNode
  /** Cor de fundo da área de conteúdo; por padrão vale o lilás das páginas internas. */
  className?: string
}

/**
 * Aparência comum a todas as páginas: cabeçalho no topo, conteúdo no meio
 * (recebido via `children`) e rodapé embaixo.
 */
export default function Layout({ children, className = '' }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className={`flex-1 ${className}`}>{children}</main>
      <Footer />
    </div>
  )
}
