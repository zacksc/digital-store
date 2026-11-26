/** Formato de produto usado em toda a loja. */
export type Product = {
  id: string
  name: string
  /** Imagem usada nos cartões de listagem. */
  image: string
  /** Galeria exibida na página de visualização do produto. */
  images: { src: string; bg?: string }[]
  price: number
  priceDiscount?: number
  reference: string
  stars: number
  rating: number
  description: string
  brand: string
  category: string
  gender: string
  state: string
  sizes: string[]
  colors: string[]
}

/** Link opcional renderizado no topo direito de uma <Section />. */
export type SectionLink = {
  text: string
  href: string
}

/** Item de lista do componente de informações do rodapé. */
export type FooterInformation = {
  text: string
  link: string
}

/** Opção de um grupo de filtros da página de listagem. */
export type FilterOption = {
  text: string
  value?: string
}
