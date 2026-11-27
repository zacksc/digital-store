import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import FilterGroup from '../../components/FilterGroup'
import ProductListing from '../../components/ProductListing'
import Section from '../../components/Section'
import { ChevronDownIcon, CloseIcon, FilterIcon } from '../../components/icons'
import { filters, products } from '../../data/products'
import type { Product } from '../../types'
import { normalize } from '../../utils/format'
import Layout from '../Layout'

type Order = 'mais-relevantes' | 'menor-preco' | 'maior-preco'

const ORDER_LABELS: Record<Order, string> = {
  'mais-relevantes': 'mais relevantes',
  'menor-preco': 'menor preço',
  'maior-preco': 'maior preço',
}

/** Preço que vale para o cliente: o com desconto quando existir. */
function finalPrice(product: Product): number {
  return product.priceDiscount ?? product.price
}

/** Converte a lista de rótulos em opções no formato esperado pelo FilterGroup. */
function toOptions(values: string[]) {
  return values.map((value) => ({ text: value, value }))
}

/**
 * Página de listagem: aplica a busca vinda do cabeçalho, os filtros da lateral
 * e a ordenação escolhida, sempre sobre o catálogo completo. No celular os
 * filtros ficam em uma gaveta aberta pelo botão rosa, como no Figma.
 */
export default function ProductListingPage() {
  const [searchParams] = useSearchParams()
  const term = normalize(searchParams.get('filter') ?? '')

  const [order, setOrder] = useState<Order>('mais-relevantes')
  const [brands, setBrands] = useState<string[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [genders, setGenders] = useState<string[]>([])
  const [states, setStates] = useState<string[]>([])
  const [filtrosAbertos, setFiltrosAbertos] = useState(false)

  // A tecla Esc fecha a gaveta de filtros.
  useEffect(() => {
    if (!filtrosAbertos) return
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setFiltrosAbertos(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [filtrosAbertos])

  /** Marca ou desmarca um valor dentro de um grupo de filtros. */
  function toggle(setter: React.Dispatch<React.SetStateAction<string[]>>) {
    return (value: string) =>
      setter((current) =>
        current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
      )
  }

  /** Estado é escolha única: marcar um valor substitui o anterior. */
  function toggleState(value: string) {
    setStates((current) => (current.includes(value) ? [] : [value]))
  }

  const visibleProducts = useMemo(() => {
    const matches = products.filter((product) => {
      /* A busca olha nome, tipo, marca e categoria: é o que faz os atalhos
         de categoria do rodapé e da home devolverem resultado. */
      const matchesTerm =
        term === '' ||
        [product.name, product.type, product.brand, product.category].some((campo) =>
          normalize(campo).includes(term),
        )
      const matchesBrand = brands.length === 0 || brands.includes(product.brand)
      const matchesCategory = categories.length === 0 || categories.includes(product.category)
      const matchesGender = genders.length === 0 || genders.includes(product.gender)
      const matchesState = states.length === 0 || states.includes(product.state)

      return matchesTerm && matchesBrand && matchesCategory && matchesGender && matchesState
    })

    if (order === 'mais-relevantes') return matches

    return matches.sort((a, b) =>
      order === 'menor-preco' ? finalPrice(a) - finalPrice(b) : finalPrice(b) - finalPrice(a),
    )
  }, [term, brands, categories, genders, states, order])

  const total = visibleProducts.length
  const termoExibido = searchParams.get('filter')?.trim()
  const title = termoExibido
    ? `Resultados para “${termoExibido}”  -  ${total} ${total === 1 ? 'produto' : 'produtos'}`
    : `${total} ${total === 1 ? 'produto encontrado' : 'produtos encontrados'}`

  const grupos = (
    <div className="flex flex-col gap-8">
      <FilterGroup
        title="Marca"
        inputType="checkbox"
        options={toOptions(filters.brands)}
        selected={brands}
        onChange={toggle(setBrands)}
      />
      <FilterGroup
        title="Categoria"
        inputType="checkbox"
        options={toOptions(filters.categories)}
        selected={categories}
        onChange={toggle(setCategories)}
      />
      <FilterGroup
        title="Gênero"
        inputType="checkbox"
        options={toOptions(filters.genders)}
        selected={genders}
        onChange={toggle(setGenders)}
      />
      <FilterGroup
        title="Estado"
        inputType="radio"
        options={toOptions(filters.states)}
        selected={states}
        onChange={toggleState}
      />
    </div>
  )

  return (
    <Layout>
      <div className="mx-auto w-full max-w-[1440px] px-4 py-6 lg:px-25 lg:py-14">
        {/* Barra do celular: ordenação e botão que abre os filtros. */}
        <div className="mb-6 flex items-center gap-4 lg:hidden">
          <div className="relative flex-1">
            <label htmlFor="ordenar-mobile" className="sr-only">
              Ordenar por
            </label>
            <select
              id="ordenar-mobile"
              value={order}
              onChange={(event) => setOrder(event.target.value as Order)}
              className="h-[46px] w-full appearance-none rounded-lg border border-dark-gray-2 bg-white px-4 pr-10 text-base text-dark-gray-3 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              {(Object.keys(ORDER_LABELS) as Order[]).map((value) => (
                <option key={value} value={value}>
                  Ordenar por: {ORDER_LABELS[value]}
                </option>
              ))}
            </select>
            <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-dark-gray-2" />
          </div>

          <button
            type="button"
            onClick={() => setFiltrosAbertos(true)}
            aria-expanded={filtrosAbertos}
            aria-controls="filtros"
            className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-lg bg-primary text-white transition-colors hover:bg-tertiary focus-visible:ring-2 focus-visible:ring-dark-gray focus-visible:outline-none"
          >
            <span className="sr-only">Filtrar produtos</span>
            <FilterIcon />
          </button>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Lateral de filtros do desktop. */}
          <aside className="hidden w-full lg:block lg:w-[308px] lg:shrink-0">
            <div className="mb-6">
              <label htmlFor="ordenar" className="mb-2 block text-base text-dark-gray-2">
                Ordenar por
              </label>
              <select
                id="ordenar"
                value={order}
                onChange={(event) => setOrder(event.target.value as Order)}
                className="h-[60px] w-full rounded border border-light-gray-2 bg-white px-4 text-base text-dark-gray-2 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                {(Object.keys(ORDER_LABELS) as Order[]).map((value) => (
                  <option key={value} value={value}>
                    {ORDER_LABELS[value]}
                  </option>
                ))}
              </select>
            </div>

            <div className="w-full rounded bg-white p-6">
              <h2 className="text-base text-dark-gray-2">Filtrar por</h2>
              <hr className="mt-3 mb-6 border-t border-light-gray-2" />
              {grupos}
            </div>
          </aside>

          <div className="flex-1">
            <Section title={title} titleAlign="left">
              <ProductListing products={visibleProducts} columns={3} />
            </Section>
          </div>
        </div>
      </div>

      {/* Gaveta de filtros do celular. */}
      {filtrosAbertos && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Fechar filtros"
            onClick={() => setFiltrosAbertos(false)}
            className="absolute inset-0 cursor-default bg-dark-gray/40"
          />

          <div
            id="filtros"
            role="dialog"
            aria-label="Filtrar por"
            className="absolute top-0 bottom-0 left-0 w-[82%] max-w-[330px] overflow-y-auto bg-white px-8 py-8"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-bold text-dark-gray-2">Filtrar por</h2>
              <button
                type="button"
                onClick={() => setFiltrosAbertos(false)}
                className="rounded p-1 text-dark-gray-2 transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <span className="sr-only">Fechar filtros</span>
                <CloseIcon />
              </button>
            </div>
            <hr className="mt-4 mb-6 border-light-gray-2" />
            {grupos}
          </div>
        </div>
      )}
    </Layout>
  )
}
