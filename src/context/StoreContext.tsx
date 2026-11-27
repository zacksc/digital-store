import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { Account, CartItem, Order, Product } from '../types'

type StoreValue = {
  /** Itens do carrinho, na ordem em que foram adicionados. */
  items: CartItem[]
  /** Soma das quantidades, usada no selo do ícone do carrinho. */
  count: number
  /** Soma dos preços finais (com desconto quando existir). */
  subtotal: number
  /** Desconto do cupom aplicado. */
  discount: number
  /** Frete calculado a partir do CEP. */
  shipping: number
  total: number
  addItem: (product: Product, size: string, color: string) => void
  setQuantity: (key: string, quantity: number) => void
  removeItem: (key: string) => void
  clear: () => void
  applyCoupon: (code: string) => boolean
  setShippingFromZip: (zip: string) => boolean
  /** Conta logada, ou null quando ninguém entrou. */
  account: Account | null
  signIn: (account?: Partial<Account>) => void
  signOut: () => void
  orders: Order[]
  /** Fecha a compra: guarda o pedido, esvazia o carrinho e devolve o pedido. */
  checkout: (account: Account) => Order
}

const StoreContext = createContext<StoreValue | null>(null)

/** Chave usada para guardar o estado no navegador entre visitas. */
const STORAGE_KEY = 'digital-store'

/** Conta de demonstração, com os dados que aparecem nas telas do Figma. */
const DEMO_ACCOUNT: Account = {
  name: 'Francisco Antonio Pereira',
  cpf: '123485913-35',
  email: 'francisco@gmail.com',
  phone: '(85) 5555-5555',
  address: 'Rua João Pessoa, 333',
  district: 'Centro',
  city: 'Fortaleza, Ceará',
  zip: '433-8800',
  complement: '',
}

/** Identificador do item: o mesmo tênis em tamanhos diferentes são duas linhas. */
function itemKey(productId: string, size: string, color: string): string {
  return `${productId}|${size}|${color}`
}

type SavedState = {
  items: CartItem[]
  account: Account | null
  orders: Order[]
}

function readStorage(): SavedState {
  const vazio: SavedState = { items: [], account: null, orders: [] }

  try {
    const salvo = localStorage.getItem(STORAGE_KEY)
    if (!salvo) return vazio
    return { ...vazio, ...(JSON.parse(salvo) as Partial<SavedState>) }
  } catch {
    // Um JSON inválido no navegador não pode derrubar a loja.
    return vazio
  }
}

/**
 * Guarda o que é compartilhado entre as telas: carrinho, conta e pedidos.
 * Sem back-end, o estado vive no navegador.
 */
export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SavedState>(readStorage)
  const [discount, setDiscount] = useState(0)
  const [shipping, setShipping] = useState(0)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const addItem = useCallback((product: Product, size: string, color: string) => {
    setState((current) => {
      const key = itemKey(product.id, size, color)
      const existente = current.items.find((item) => item.key === key)

      if (existente) {
        return {
          ...current,
          items: current.items.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
          ),
        }
      }

      const novo: CartItem = {
        key,
        productId: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
        priceDiscount: product.priceDiscount,
        size,
        color,
        quantity: 1,
      }

      return { ...current, items: [...current.items, novo] }
    })
  }, [])

  const setQuantity = useCallback((key: string, quantity: number) => {
    setState((current) => ({
      ...current,
      items: current.items
        .map((item) => (item.key === key ? { ...item, quantity: Math.max(0, quantity) } : item))
        .filter((item) => item.quantity > 0),
    }))
  }, [])

  const removeItem = useCallback((key: string) => {
    setState((current) => ({ ...current, items: current.items.filter((item) => item.key !== key) }))
  }, [])

  const clear = useCallback(() => {
    setState((current) => ({ ...current, items: [] }))
    setDiscount(0)
  }, [])

  /** Único cupom aceito na demonstração: DIGITAL30, de R$ 30,00. */
  const applyCoupon = useCallback((code: string) => {
    const valido = code.trim().toUpperCase() === 'DIGITAL30'
    setDiscount(valido ? 30 : 0)
    return valido
  }, [])

  /** Frete fictício: grátis para CEPs de Fortaleza (60...), R$ 25,00 nos demais. */
  const setShippingFromZip = useCallback((zip: string) => {
    const digitos = zip.replace(/\D/g, '')
    if (digitos.length < 8) return false
    setShipping(digitos.startsWith('60') ? 0 : 25)
    return true
  }, [])

  const signIn = useCallback((account?: Partial<Account>) => {
    setState((current) => ({ ...current, account: { ...DEMO_ACCOUNT, ...account } }))
  }, [])

  const signOut = useCallback(() => {
    setState((current) => ({ ...current, account: null }))
  }, [])

  const subtotal = useMemo(
    () =>
      state.items.reduce(
        (soma, item) => soma + (item.priceDiscount ?? item.price) * item.quantity,
        0,
      ),
    [state.items],
  )

  const count = useMemo(
    () => state.items.reduce((soma, item) => soma + item.quantity, 0),
    [state.items],
  )

  const total = Math.max(0, subtotal + shipping - discount)

  const checkout = useCallback(
    (account: Account) => {
      const pedido: Order = {
        id: String(Date.now()),
        number: String(Math.floor(Math.random() * 9_000_000_000) + 1_000_000_000),
        createdAt: new Date().toISOString(),
        status: 'Produto em trânsito',
        items: state.items,
        total,
        account,
      }

      setState((current) => ({
        ...current,
        items: [],
        account,
        orders: [pedido, ...current.orders],
      }))
      setDiscount(0)
      setShipping(0)

      return pedido
    },
    [state.items, total],
  )

  const value: StoreValue = {
    items: state.items,
    count,
    subtotal,
    discount,
    shipping,
    total,
    addItem,
    setQuantity,
    removeItem,
    clear,
    applyCoupon,
    setShippingFromZip,
    account: state.account,
    signIn,
    signOut,
    orders: state.orders,
    checkout,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

/** Acessa o estado da loja. Só funciona dentro do <StoreProvider />. */
export function useStore(): StoreValue {
  const value = useContext(StoreContext)
  if (!value) throw new Error('useStore precisa estar dentro de <StoreProvider />')
  return value
}
