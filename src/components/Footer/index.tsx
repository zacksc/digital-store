import facebook from '../../assets/facebook.svg'
import instagram from '../../assets/instagram.svg'
import twitter from '../../assets/twitter.svg'
import type { FooterInformation } from '../../types'
import FooterInformations from '../FooterInformations'
import Logo from '../Logo'

const INFORMACOES: FooterInformation[] = [
  { text: 'Sobre Drip Store', link: '/sobre' },
  { text: 'Segurança', link: '/seguranca' },
  { text: 'Wishlist', link: '/wishlist' },
  { text: 'Blog', link: '/blog' },
  { text: 'Trabalhe conosco', link: '/trabalhe-conosco' },
  { text: 'Meus Pedidos', link: '/meus-pedidos' },
]

const CATEGORIAS: FooterInformation[] = [
  { text: 'Camisetas', link: '/produtos?filter=camiseta' },
  { text: 'Calças', link: '/produtos?filter=calca' },
  { text: 'Bonés', link: '/produtos?filter=bone' },
  { text: 'Headphones', link: '/produtos?filter=headphone' },
  { text: 'Tênis', link: '/produtos?filter=tenis' },
]

const CONTATO: FooterInformation[] = [
  { text: 'Av. Santos Dumont, 1510 - 1 andar - Aldeota, Fortaleza - CE, 60150-161', link: '/contato' },
  { text: '(85) 3051-3411', link: 'tel:+558530513411' },
]

/* Calculado uma vez, fora da renderização, para o componente ser puro. */
const ANO_ATUAL = new Date().getFullYear()

const REDES = [
  { name: 'Facebook', icon: facebook, href: 'https://facebook.com' },
  { name: 'Instagram', icon: instagram, href: 'https://instagram.com' },
  { name: 'Twitter', icon: twitter, href: 'https://twitter.com' },
]

/** Rodapé do layout, com descrição da empresa, redes sociais e colunas de links. */
export default function Footer() {
  return (
    <footer className="bg-dark-gray text-white">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-12 lg:px-20 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[2fr_1fr_1fr_1.5fr]">
          <div>
            <Logo variant="footer" />
            <p className="mt-6 max-w-[300px] text-sm text-white">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque dictum, erat
              vitae tincidunt molestie, nulla risus aliquet nisi, in rhoncus quam risus eu nibh.
            </p>
            <ul className="mt-6 flex items-center gap-4">
              {REDES.map((rede) => (
                <li key={rede.name}>
                  <a
                    href={rede.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={rede.name}
                    className="inline-block rounded transition-opacity hover:opacity-70 focus-visible:ring-2 focus-visible:ring-secondary focus-visible:outline-none"
                  >
                    <img src={rede.icon} alt="" aria-hidden="true" width={24} height={24} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <FooterInformations title="Informação" informations={INFORMACOES} />
          <FooterInformations title="Categorias" informations={CATEGORIAS} />
          <FooterInformations title="Contato" informations={CONTATO} />
        </div>

        <hr className="mt-12 border-dark-gray-2" />
        <p className="mt-6 text-center text-sm text-white">
          &copy; {ANO_ATUAL} Digital Store
        </p>
      </div>
    </footer>
  )
}
