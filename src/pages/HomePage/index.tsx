import Gallery from '../../components/Gallery'
import ProductListing from '../../components/ProductListing'
import Section from '../../components/Section'
import { collections, homeSlides, products } from '../../data/products'
import Layout from '../Layout'

/** Página inicial: slide principal, coleções em destaque e produtos em alta. */
export default function HomePage() {
  const highlights = products.slice(0, 8)

  return (
    <Layout>
      <Gallery images={homeSlides} width="1440" height="681" />

      <div className="mx-auto w-full max-w-[1440px] px-4 py-12 lg:px-20 lg:py-16">
        <Section title="Coleções em destaque" titleAlign="center">
          <ul className="grid gap-6 sm:grid-cols-3">
            {collections.map((collection) => (
              <li key={collection.src}>
                <img
                  src={collection.src}
                  alt={collection.alt}
                  loading="lazy"
                  className="w-full rounded object-cover"
                />
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-4 pb-16 lg:px-20 lg:pb-24">
        <Section title="Produtos em alta" titleAlign="left" link={{ text: 'Ver todos', href: '/produtos' }}>
          <ProductListing products={highlights} />
        </Section>
      </div>
    </Layout>
  )
}
