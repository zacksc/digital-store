import type { Product } from '../../types'
import ProductCard from '../ProductCard'

/** Campos mínimos que a listagem precisa de cada produto. */
export type ListedProduct = Pick<Product, 'name' | 'image' | 'price'> &
  Partial<Pick<Product, 'priceDiscount' | 'id' | 'category'>>

type ProductListingProps = {
  /** Lista de produtos renderizada com o componente <ProductCard />. */
  products: ListedProduct[]
  /** Colunas da grade em telas grandes. */
  columns?: 3 | 4
  className?: string
}

/** Encapsulador que acomoda vários <ProductCard /> em uma grade responsiva. */
export default function ProductListing({
  products,
  columns = 4,
  className = '',
}: ProductListingProps) {
  if (products.length === 0) {
    return (
      <p className="rounded bg-white p-8 text-center text-dark-gray-3">
        Nenhum produto encontrado com os filtros selecionados.
      </p>
    )
  }

  return (
    <div
      className={`grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 ${
        columns === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
      } ${className}`}
    >
      {products.map((product, index) => (
        <ProductCard
          key={product.id ?? `${product.name}-${index}`}
          id={product.id}
          image={product.image}
          name={product.name}
          price={product.price}
          priceDiscount={product.priceDiscount}
          category={product.category}
        />
      ))}
    </div>
  )
}
