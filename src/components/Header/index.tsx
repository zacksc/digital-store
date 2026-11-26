import { useState } from 'react'
import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom'
import miniCart from '../../assets/mini-cart.svg'
import Logo from '../Logo'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Produtos', to: '/produtos' },
  { label: 'Categorias', to: '/categorias' },
  { label: 'Meus Pedidos', to: '/meus-pedidos' },
]

/**
 * Cabeçalho fixo do layout: logo, busca, acesso à conta, carrinho e navegação
 * principal. A busca redireciona para /produtos?filter=<termo>.
 */
export default function Header() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [term, setTerm] = useState(searchParams.get('filter') ?? '')
  const [menuOpen, setMenuOpen] = useState(false)

  function handleSearch(event: React.FormEvent) {
    event.preventDefault()
    const query = term.trim()
    navigate(query ? `/produtos?filter=${encodeURIComponent(query)}` : '/produtos')
    setMenuOpen(false)
  }

  return (
    <header className="bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center gap-4 px-4 pt-6 pb-2 lg:px-20 lg:pt-10">
        <Logo />

        {/* Campo de busca: envia ao clicar na lupa ou ao pressionar Enter. */}
        <form
          role="search"
          onSubmit={handleSearch}
          className="order-3 w-full lg:order-2 lg:w-auto lg:flex-1"
        >
          <label htmlFor="busca" className="sr-only">
            Pesquisar produto
          </label>
          <div className="relative">
            <input
              id="busca"
              type="search"
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              placeholder="Pesquisar produto..."
              className="h-[60px] w-full rounded-lg bg-light-gray-3 pr-14 pl-6 text-base text-dark-gray-2 outline-none placeholder:text-light-gray focus-visible:ring-2 focus-visible:ring-primary"
            />
            <button
              type="submit"
              aria-label="Pesquisar"
              className="absolute top-1/2 right-4 -translate-y-1/2 rounded p-1 text-light-gray transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </form>

        {/* Área de redirecionamento + carrinho. */}
        <div className="order-2 ml-auto flex items-center gap-6 lg:order-3">
          <Link
            to="/cadastro"
            className="hidden text-base text-dark-gray-2 underline decoration-dark-gray-2 transition-colors hover:text-primary sm:inline"
          >
            Cadastre-se
          </Link>
          <Link
            to="/entrar"
            className="flex h-10 w-[114px] items-center justify-center rounded border-0 bg-primary text-sm font-bold text-white transition-colors hover:bg-tertiary"
          >
            Entrar
          </Link>
          <img src={miniCart} alt="" aria-hidden="true" width={24} height={24} className="shrink-0" />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="navegacao-principal"
            className="rounded p-1 text-dark-gray-2 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none lg:hidden"
          >
            <span className="sr-only">Abrir navegação</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Navegação principal: o link da página atual fica rosa e sublinhado. */}
      <nav
        id="navegacao-principal"
        aria-label="Navegação principal"
        className={`mx-auto w-full max-w-[1440px] px-4 pb-4 lg:block lg:px-20 ${menuOpen ? 'block' : 'hidden'}`}
      >
        <ul className="flex flex-col gap-4 lg:flex-row lg:gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `inline-block pb-1 text-base transition-colors ${
                    isActive
                      ? 'border-b-2 border-primary font-medium text-primary'
                      : 'border-b-2 border-transparent text-dark-gray-2 hover:text-primary'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
