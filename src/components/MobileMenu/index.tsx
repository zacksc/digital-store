import { Link, NavLink } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'

export type NavItem = { label: string; to: string }

type MobileMenuProps = {
  links: NavItem[]
  onClose: () => void
}

const linkClasses = ({ isActive }: { isActive: boolean }) =>
  `inline-block border-b-2 pb-1 text-base transition-colors ${
    isActive
      ? 'border-primary font-bold text-primary'
      : 'border-transparent text-dark-gray-2 hover:text-primary'
  }`

/**
 * Menu lateral do celular. Quando há uma conta logada, o topo mostra a
 * saudação e os atalhos da conta, como na tela "Menu open logado" do Figma.
 */
export default function MobileMenu({ links, onClose }: MobileMenuProps) {
  const { account, signOut } = useStore()

  return (
    <div className="flex h-full flex-col bg-white px-8 pt-8 pb-10">
      {account && (
        <div className="mb-6">
          <p className="text-base font-bold text-dark-gray-2">
            Olá {account.name.split(' ')[0]}
          </p>
          <ul className="mt-6 flex flex-col gap-4">
            <li>
              <NavLink to="/minhas-informacoes" onClick={onClose} className={linkClasses}>
                Minhas Informações
              </NavLink>
            </li>
            <li>
              <NavLink to="/metodos-de-pagamento" onClick={onClose} className={linkClasses}>
                Métodos de Pagamento
              </NavLink>
            </li>
          </ul>
          <hr className="mt-6 border-light-gray-2" />
        </div>
      )}

      <nav aria-label="Páginas">
        <p className="text-base font-bold text-dark-gray-2">Páginas</p>
        <ul className="mt-6 flex flex-col gap-4">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                onClick={onClose}
                className={linkClasses}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-auto pt-10">
        <hr className="mb-8 border-light-gray-2" />

        {account ? (
          <button
            type="button"
            onClick={() => {
              signOut()
              onClose()
            }}
            className="h-[48px] w-full rounded-lg bg-primary text-base font-bold text-white transition-colors hover:bg-tertiary focus-visible:ring-2 focus-visible:ring-dark-gray focus-visible:outline-none"
          >
            Sair
          </button>
        ) : (
          <>
            <Link
              to="/entrar"
              onClick={onClose}
              className="flex h-[48px] w-full items-center justify-center rounded-lg bg-primary text-base font-bold text-white transition-colors hover:bg-tertiary focus-visible:ring-2 focus-visible:ring-dark-gray focus-visible:outline-none"
            >
              Entrar
            </Link>

            <Link
              to="/cadastro"
              onClick={onClose}
              className="mx-auto mt-6 block w-fit rounded text-base text-dark-gray-2 underline transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              Cadastre-se
            </Link>
          </>
        )}
      </div>
    </div>
  )
}
