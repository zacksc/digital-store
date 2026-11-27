import CategoryCircles from '../../components/CategoryCircles'
import Section from '../../components/Section'
import Layout from '../Layout'

/** Página das categorias da loja, alcançada pelo menu principal. */
export default function CategoriesPage() {
  return (
    <Layout>
      <div className="mx-auto w-full max-w-[1440px] px-4 py-6 lg:px-25 lg:py-14">
        <Section title="Categorias" titleAlign="left">
          <CategoryCircles />
        </Section>
      </div>
    </Layout>
  )
}
