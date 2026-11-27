import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'
import CartMenu from '../CartMenu'
import { CartIcon, CloseIcon, MenuIcon, SearchIcon } from '../icons'
import Logo from '../Logo'
import MobileMenu from '../MobileMenu'
import type { NavItem } from '../MobileMenu'

const NAV_LINKS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Produtos', to: '/produtos' },
  { label: 'Categorias', to: '/categorias' },
  { label: 'Meus Pedidos', to: '/meus-pedidos' },
]

/** Nenhuma gaveta aberta, ou qual delas está aberta. */
type Painel = null | 'menu' | 'busca' | 'carrinho'

/**
 * Cabeçalho do layout. No celular ele segue o Figma: menu à esquerda, logo no
 * centro, busca e carrinho à direita, cada um abrindo o seu painel. A partir de
 * `lg` volta o formato do desktop, com o campo de busca sempre visível e a
 * navegação em uma segunda linha.
 */
export default function Header() {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const { count, account } = useStore()

  const [term, setTerm] = useState(searchParams.get('filter') ?? '')
  const [painel, setPainel] = useState<Painel>(null)
  const buscaMobile = useRef<HTMLInputElement>(null)

  // Trocar de página fecha qualquer painel que tenha ficado aberto.
  const [rotaAnterior, setRotaAnterior] = useState(location.pathname)
  if (rotaAnterior !== location.pathname) {
    setRotaAnterior(location.pathname)
    setPainel(null)
  }

  // A tecla Esc fecha o painel aberto, como em qualquer menu do sistema.
  useEffect(() => {
    if (!painel) return
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setPainel(null)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [painel])

  // Abrir a busca leva o cursor direto para o campo.
  useEffect(() => {
    if (painel === 'busca') buscaMobile.current?.focus()
  }, [painel])

  function handleSearch(event: React.FormEvent) {
    event.preventDefault()
    const query = term.trim()
    navigate(query ? `/produtos?filter=${encodeURIComponent(query)}` : '/produtos')
    setPainel(null)
  }

  const iconeBotao =
    'rounded p-1 text-dark-gray-2 transition-colors hover:text-primary ' +
    'focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none'

  return (
    <header className="relative z-30 bg-white">
      <div className="relative z-40 mx-auto flex w-full max-w-[1440px] items-center gap-4 bg-white px-4 py-4 lg:gap-8 lg:px-25 lg:py-6">
        {/* Celular: abre o menu lateral. */}
        <button
          type="button"
          onClick={() => setPainel((atual) => (atual === 'menu' ? null : 'menu'))}
          aria-expanded={painel === 'menu'}
          aria-controls="menu-lateral"
          className={`${iconeBotao} lg:hidden`}
        >
          <span className="sr-only">{painel === 'menu' ? 'Fechar menu' : 'Abrir menu'}</span>
          {painel === 'menu' ? <CloseIcon /> : <MenuIcon />}
        </button>

        <Logo className="mx-auto lg:mx-0" />

        {/* Busca fixa do desktop. */}
        <form role="search" onSubmit={handleSearch} className="hidden flex-1 lg:block">
          <label htmlFor="busca-desktop" className="sr-only">
            Pesquisar produto
          </label>
          <div className="relative">
            <input
              id="busca-desktop"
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
              <SearchIcon />
            </button>
          </div>
        </form>

        <div className="flex items-center gap-4 lg:gap-6">
          {/* Celular: alterna o campo de busca abaixo do cabeçalho. */}
          <button
            type="button"
            onClick={() => setPainel((atual) => (atual === 'busca' ? null : 'busca'))}
            aria-expanded={painel === 'busca'}
            aria-controls="busca-mobile"
            className={`${iconeBotao} ${painel === 'busca' ? 'text-primary' : 'text-light-gray'} lg:hidden`}
          >
            <span className="sr-only">Pesquisar produto</span>
            <SearchIcon />
          </button>

          {account ? (
            <Link
              to="/minhas-informacoes"
              className="hidden text-base text-dark-gray-2 underline transition-colors hover:text-primary lg:inline"
            >
              Olá {account.name.split(' ')[0]}
            </Link>
          ) : (
            <>
              <Link
                to="/cadastro"
                className="hidden text-base text-dark-gray-2 underline transition-colors hover:text-primary lg:inline"
              >
                Cadastre-se
              </Link>
              <Link
                to="/entrar"
                className="hidden h-10 w-[114px] items-center justify-center rounded bg-primary text-sm font-bold text-white transition-colors hover:bg-tertiary lg:flex"
              >
                Entrar
              </Link>
            </>
          )}

          {/* Carrinho com o selo da quantidade, como no Figma. */}
          <button
            type="button"
            onClick={() => setPainel((atual) => (atual === 'carrinho' ? null : 'carrinho'))}
            aria-expanded={painel === 'carrinho'}
            aria-controls="mini-carrinho"
            className={`${iconeBotao} relative text-primary`}
          >
            <span className="sr-only">
              {count > 0 ? `Carrinho com ${count} item(ns)` : 'Carrinho vazio'}
            </span>
            <CartIcon />
            {count > 0 && (
              <span
                aria-hidden="true"
                className="absolute -top-1 -right-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[11px] font-bold text-white"
              >
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Campo de busca do celular, que aparece abaixo do cabeçalho. */}
      {painel === 'busca' && (
        <form
          id="busca-mobile"
          role="search"
          onSubmit={handleSearch}
          className="border-t border-light-gray-3 px-4 pt-2 pb-4 lg:hidden"
        >
          <label htmlFor="busca-celular" className="sr-only">
            Pesquisar produto
          </label>
          <div className="relative">
            <input
              id="busca-celular"
              ref={buscaMobile}
              type="search"
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              placeholder="Pesquisar produto..."
              className="h-[56px] w-full rounded-lg bg-light-gray-3 pr-14 pl-6 text-base text-dark-gray-2 outline-none placeholder:text-light-gray focus-visible:ring-2 focus-visible:ring-primary"
            />
            <button
              type="submit"
              aria-label="Pesquisar"
              className="absolute top-1/2 right-4 -translate-y-1/2 rounded p-1 text-light-gray transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <SearchIcon />
            </button>
          </div>
        </form>
      )}

      {/* Navegação principal, só no desktop. */}
      <nav
        aria-label="Navegação principal"
        className="mx-auto hidden w-full max-w-[1440px] px-25 pb-4 lg:block"
      >
        <ul className="flex flex-row gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `inline-block border-b-2 pb-1 text-base transition-colors ${
                    isActive
                      ? 'border-primary font-medium text-primary'
                      : 'border-transparent text-dark-gray-2 hover:text-primary'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Fundo escurecido compartilhado pelo menu e pelo mini-carrinho. */}
      {(painel === 'menu' || painel === 'carrinho') && (
        <button
          type="button"
          aria-label="Fechar"
          onClick={() => setPainel(null)}
          className="fixed inset-0 top-0 z-20 cursor-default bg-dark-gray/40"
        />
      )}

      {painel === 'menu' && (
        <div
          id="menu-lateral"
          className="fixed top-0 bottom-0 left-0 z-30 w-[82%] max-w-[330px] overflow-y-auto pt-[72px] lg:hidden"
        >
          <MobileMenu links={NAV_LINKS} onClose={() => setPainel(null)} />
        </div>
      )}

      {painel === 'carrinho' && (
        <div
          id="mini-carrinho"
          className="absolute top-full right-0 left-0 z-30 mx-auto w-full max-w-[1440px] px-4 lg:px-25"
        >
          <div className="ml-auto w-full max-w-[400px]">
            <CartMenu onClose={() => setPainel(null)} />
          </div>
        </div>
      )}
    </header>
  )
}
