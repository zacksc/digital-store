import airJordan from '../../assets/produtos/nike-dunk-amarelo.webp'
import CategoryCircles from '../../components/CategoryCircles'
import CollectionCard from '../../components/CollectionCard'
import Hero from '../../components/Hero'
import ProductListing from '../../components/ProductListing'
import Section from '../../components/Section'
import SpecialOffer from '../../components/SpecialOffer'
import { collections, products } from '../../data/products'
import Layout from '../Layout'

/** Página inicial: banner, coleções, categorias, produtos em alta e oferta. */
export default function HomePage() {
  const highlights = products.slice(0, 8)

  return (
    <Layout className="bg-light-gray-3">
      <Hero />

      <div className="mx-auto w-full max-w-[1440px] px-4 py-10 lg:px-25 lg:py-16">
        <Section title="Coleções em destaque" titleAlign="center">
          <ul className="grid gap-4 sm:grid-cols-3 lg:gap-6">
            {collections.map((collection) => (
              <li key={collection.src}>
                <CollectionCard
                  image={collection.src}
                  alt={collection.alt}
                  discount={collection.discount}
                  href={collection.href}
                />
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-4 pb-10 lg:px-25 lg:pb-16">
        <Section title="Coleções em destaque" titleAlign="center">
          <CategoryCircles />
        </Section>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-4 pb-12 lg:px-25 lg:pb-24">
        <Section
          title="Produtos em alta"
          titleAlign="left"
          link={{ text: 'Ver todos', href: '/produtos' }}
        >
          <ProductListing products={highlights} />
        </Section>
      </div>

      <SpecialOffer
        image={airJordan}
        eyebrow="Oferta especial"
        title="Air Jordan edição de colecionador"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip."
        href="/product/10"
      />
    </Layout>
  )
}
