import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'
import type { Product } from '../../types'
import BuyBox from '../BuyBox'
import Gallery from '../Gallery'
import ProductOptions from '../ProductOptions'

type ProductDetailsProps = {
  product: Product
}

/**
 * Bloco principal da página de produto: galeria à esquerda e caixa de compra à
 * direita, com as variações de tamanho e cor como filhos do <BuyBox />.
 */
export default function ProductDetails({ product }: ProductDetailsProps) {
  const [size, setSize] = useState(product.sizes[0])
  const [color, setColor] = useState(product.colors[0])
  const { addItem } = useStore()
  const navigate = useNavigate()

  /** Põe o produto escolhido no carrinho e leva para a página do carrinho. */
  function handleBuy() {
    addItem(product, size, color)
    navigate('/carrinho')
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[700px_1fr] lg:gap-16">
      <Gallery
        images={product.images.map((image) => ({ ...image, alt: product.name }))}
        width="700"
        height="570"
        radius="4px"
        showThumbs
        slideClassName="bg-white"
        fit="contain"
      />

      <BuyBox
        name={product.name}
        reference={product.reference}
        category={product.category}
        brand={product.brand}
        stars={product.stars}
        rating={product.rating}
        price={product.price}
        priceDiscount={product.priceDiscount}
        description={product.description}
        onBuy={handleBuy}
      >
        <div>
          <h3 className="mb-3 text-base font-bold text-dark-gray-2">Tamanho</h3>
          <ProductOptions
            label="Tamanho"
            options={product.sizes}
            shape="square"
            type="text"
            radius="4px"
            selected={size}
            onSelect={setSize}
          />
        </div>

        <div>
          <h3 className="mb-3 text-base font-bold text-dark-gray-2">Cor</h3>
          <ProductOptions
            label="Cor"
            options={product.colors}
            shape="circle"
            type="color"
            selected={color}
            onSelect={setColor}
          />
        </div>
      </BuyBox>
    </div>
  )
}
