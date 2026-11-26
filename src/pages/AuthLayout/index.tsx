import type { ReactNode } from 'react'
import Footer from '../../components/Footer'
import Logo from '../../components/Logo'
import dia1 from '../../assets/produtos/nike-air-max-dia-1.webp'
import dia2 from '../../assets/produtos/nike-air-max-dia-2.webp'

type AuthLayoutProps = {
  children: ReactNode
}

/**
 * Layout das telas de acesso: cabeçalho só com a logo, fundo em degradê lilás
 * com os tênis à direita e o rodapé comum do site.
 */
export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-white">
        <div className="mx-auto flex w-full max-w-[1440px] justify-center px-4 py-6 lg:justify-start lg:px-25">
          <Logo />
        </div>
      </header>

      <main className="flex-1 bg-gradient-to-b from-[#B5B6F2] to-[#D9D9F5]">
        <div className="mx-auto grid w-full max-w-[1440px] items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:px-25 lg:py-20">
          <div className="w-full max-w-[585px]">{children}</div>

          <div
            aria-hidden="true"
            className="relative hidden h-[560px] items-center justify-center lg:flex"
          >
            <img
              src={dia1}
              alt=""
              className="absolute top-4 left-4 w-[320px] -rotate-6 drop-shadow-xl"
            />
            <img
              src={dia2}
              alt=""
              className="absolute right-0 bottom-8 w-[300px] rotate-6 drop-shadow-xl"
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
