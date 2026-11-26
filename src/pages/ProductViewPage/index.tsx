import { Link, useParams } from 'react-router-dom'
import Breadcrumb from '../../components/Breadcrumb'
import ProductDetails from '../../components/ProductDetails'
import ProductListing from '../../components/ProductListing'
import Section from '../../components/Section'
import { getProductById, products } from '../../data/products'
import Layout from '../Layout'

/** Página de visualização do produto, com galeria, buy box e recomendados. */
export default function ProductViewPage() {
  const { id } = useParams<{ id: string }>()
  const product = id ? getProductById(id) : undefined

  if (!product) {
    return (
      <Layout>
        <div className="mx-auto w-full max-w-[1440px] px-4 py-24 text-center lg:px-25">
          <h1 className="text-2xl font-bold text-dark-gray">Produto não encontrado</h1>
          <p className="mt-2 text-dark-gray-3">
            O produto que você procura não existe ou saiu do catálogo.
          </p>
          <Link
            to="/produtos"
            className="mt-6 inline-block rounded bg-primary px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-tertiary"
          >
            Ver todos os produtos
          </Link>
        </div>
      </Layout>
    )
  }

  // Recomendados: outros produtos da mesma categoria, completando com o catálogo.
  const recommended = products
    .filter((item) => item.id !== product.id)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 4)

  return (
    <Layout>
      <div className="mx-auto w-full max-w-[1440px] px-4 pt-6 lg:px-25">
        <Breadcrumb
          items={[
            { label: 'Home', to: '/' },
            { label: 'Produtos', to: '/produtos' },
            { label: product.category, to: `/produtos?filter=${product.category}` },
            { label: product.brand, to: `/produtos?filter=${product.brand}` },
            { label: product.name },
          ]}
        />
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-4 py-8 lg:px-25 lg:py-10">
        <ProductDetails key={product.id} product={product} />
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-4 pb-16 lg:px-25 lg:pb-24">
        <Section
          title="Produtos Relacionados"
          titleAlign="left"
          link={{ text: 'Ver todos', href: '/produtos' }}
        >
          <ProductListing products={recommended} />
        </Section>
      </div>
    </Layout>
  )
}
