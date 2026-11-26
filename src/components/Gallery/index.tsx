import { useState } from 'react'
import arrowLeft from '../../assets/arrow-left.svg'
import arrowRight from '../../assets/arrow-right.svg'

export type GalleryImage = { src: string; alt?: string }

type GalleryProps = {
  images: GalleryImage[]
  className?: string
  /** Largura do slide em pixels. Ex.: width="1440" */
  width?: string
  /** Altura do slide em pixels. Ex.: height="681" */
  height?: string
  /** Arredondamento das bordas. Ex.: radius="4px" */
  radius?: string
  /** Quando presente, exibe as miniaturas (117x95) abaixo do slide. */
  showThumbs?: boolean
}

/**
 * Slide de imagens com navegação por setas e miniaturas opcionais.
 *
 * As imagens ficam lado a lado em uma faixa que desliza horizontalmente; apenas
 * a imagem atual fica visível porque o contêiner recorta o excedente.
 */
export default function Gallery({
  images,
  className = '',
  width,
  height,
  radius = '0px',
  showThumbs = false,
}: GalleryProps) {
  const [current, setCurrent] = useState(0)

  // Se a lista de imagens mudar (outro produto, por exemplo), volta para a primeira.
  // A chave é derivada dos caminhos porque o array chega novo a cada renderização.
  const imagesKey = images.map((image) => image.src).join('|')
  const [previousKey, setPreviousKey] = useState(imagesKey)

  if (imagesKey !== previousKey) {
    setPreviousKey(imagesKey)
    setCurrent(0)
  }

  if (images.length === 0) return null

  const isFirst = current === 0
  const isLast = current === images.length - 1

  return (
    <div className={`w-full ${className}`}>
      <div
        className="relative mx-auto w-full overflow-hidden bg-light-gray-3"
        style={{
          maxWidth: width ? `${width}px` : undefined,
          aspectRatio: width && height ? `${width} / ${height}` : undefined,
          borderRadius: radius,
        }}
      >
        {/* Faixa com todas as imagens; o deslocamento revela a imagem atual. */}
        <div
          className="flex h-full w-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {images.map((image, index) => (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt ?? `Imagem ${index + 1} de ${images.length}`}
              className="h-full w-full shrink-0 object-cover"
              style={{ borderRadius: radius }}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setCurrent((index) => index - 1)}
          disabled={isFirst}
          aria-label="Imagem anterior"
          className="absolute top-1/2 left-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 transition-opacity hover:bg-white disabled:cursor-not-allowed disabled:opacity-30 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          <img src={arrowLeft} alt="" aria-hidden="true" width={16} height={16} />
        </button>

        <button
          type="button"
          onClick={() => setCurrent((index) => index + 1)}
          disabled={isLast}
          aria-label="Próxima imagem"
          className="absolute top-1/2 right-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 transition-opacity hover:bg-white disabled:cursor-not-allowed disabled:opacity-30 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          <img src={arrowRight} alt="" aria-hidden="true" width={16} height={16} />
        </button>
      </div>

      {showThumbs && (
        <ul className="mt-6 flex flex-wrap gap-4">
          {images.map((image, index) => (
            <li key={`thumb-${image.src}`}>
              <button
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Ver imagem ${index + 1}`}
                aria-current={index === current}
                className={`block h-[95px] w-[117px] overflow-hidden transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                  index === current ? 'border-2 border-primary' : 'border-2 border-transparent'
                }`}
                style={{ borderRadius: radius }}
              >
                <img
                  src={image.src}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                  style={{ borderRadius: radius }}
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
