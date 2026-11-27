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
  /** Tipo do produto mostrado acima do nome no cartão, por exemplo "Tênis". */
  type: string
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

/** Linha do carrinho: um produto em um tamanho e uma cor. */
export type CartItem = {
  /** Identificador da linha: produto + tamanho + cor. */
  key: string
  productId: string
  name: string
  image: string
  price: number
  priceDiscount?: number
  size: string
  color: string
  quantity: number
}

/** Dados da pessoa logada, mostrados em "Minhas Informações". */
export type Account = {
  name: string
  cpf: string
  email: string
  phone: string
  address: string
  district: string
  city: string
  zip: string
  complement: string
}

/** Situação de um pedido na tela "Meus Pedidos". */
export type OrderStatus = 'Produto em trânsito' | 'Finalizado' | 'Cancelado'

/** Pedido fechado, guardado para a tela "Meus Pedidos". */
export type Order = {
  id: string
  number: string
  createdAt: string
  status: OrderStatus
  items: CartItem[]
  total: number
  account: Account
}
