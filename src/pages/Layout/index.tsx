import type { ReactNode } from 'react'
import Footer from '../../components/Footer'
import Header from '../../components/Header'

type LayoutProps = {
  children: ReactNode
}

/**
 * Aparência comum a todas as páginas: cabeçalho no topo, conteúdo no meio
 * (recebido via `children`) e rodapé embaixo.
 */
export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
