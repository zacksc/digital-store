import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import FilterGroup from '../../components/FilterGroup'
import ProductListing from '../../components/ProductListing'
import Section from '../../components/Section'
import { filters, products } from '../../data/products'
import type { Product } from '../../types'
import Layout from '../Layout'

type Order = 'menor-preco' | 'maior-preco'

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
 * e a ordenação escolhida, sempre sobre o catálogo completo.
 */
export default function ProductListingPage() {
  const [searchParams] = useSearchParams()
  const term = searchParams.get('filter')?.trim().toLowerCase() ?? ''

  const [order, setOrder] = useState<Order>('menor-preco')
  const [brands, setBrands] = useState<string[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [genders, setGenders] = useState<string[]>([])
  const [states, setStates] = useState<string[]>([])

  /** Marca ou desmarca um valor dentro de um grupo de filtros. */
  function toggle(setter: React.Dispatch<React.SetStateAction<string[]>>) {
    return (value: string) =>
      setter((current) =>
        current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
      )
  }

  const visibleProducts = useMemo(() => {
    const matches = products.filter((product) => {
      const matchesTerm = term === '' || product.name.toLowerCase().includes(term)
      const matchesBrand = brands.length === 0 || brands.includes(product.brand)
      const matchesCategory = categories.length === 0 || categories.includes(product.category)
      const matchesGender = genders.length === 0 || genders.includes(product.gender)
      const matchesState = states.length === 0 || states.includes(product.state)

      return matchesTerm && matchesBrand && matchesCategory && matchesGender && matchesState
    })

    return matches.sort((a, b) =>
      order === 'menor-preco'
        ? finalPrice(a) - finalPrice(b)
        : finalPrice(b) - finalPrice(a),
    )
  }, [term, brands, categories, genders, states, order])

  const total = visibleProducts.length
  const title = `${total} ${total === 1 ? 'produto encontrado' : 'produtos encontrados'}`

  return (
    <Layout>
      <div className="mx-auto w-full max-w-[1440px] px-4 py-10 lg:px-20 lg:py-14">
        {term && (
          <p className="mb-8 text-base text-dark-gray-3">
            Resultados para <strong className="text-dark-gray">{searchParams.get('filter')}</strong>
          </p>
        )}

        <div className="flex flex-col gap-8 lg:flex-row">
          <aside className="w-full lg:w-[308px] lg:shrink-0">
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
                <option value="menor-preco">Menor preço</option>
                <option value="maior-preco">Maior preço</option>
              </select>
            </div>

            <div className="w-full rounded bg-white p-6">
              <h2 className="text-base text-dark-gray-2">Filtrar por</h2>
              <hr className="mt-3 mb-6 border-t border-light-gray-2" />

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
                  inputType="checkbox"
                  options={toOptions(filters.states)}
                  selected={states}
                  onChange={toggle(setStates)}
                />
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <Section title={title} titleAlign="left">
              <ProductListing products={visibleProducts} className="lg:grid-cols-3" />
            </Section>
          </div>
        </div>
      </div>
    </Layout>
  )
}
