import { Link } from 'react-router-dom'
import Gallery from '../Gallery'
import type { GalleryImage } from '../Gallery'

type HeroProps = {
  images: GalleryImage[]
}

/**
 * Banner principal da home: texto da oferta à esquerda e slide de imagens à
 * direita, com indicadores em pontos.
 */
export default function Hero({ images }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-light-gray-3">
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-8 px-4 py-12 lg:grid-cols-2 lg:gap-4 lg:px-25 lg:py-20">
        <div className="relative z-10 max-w-[520px]">
          <p className="text-base font-bold text-warning">Melhores ofertas personalizadas</p>

          <h1 className="mt-4 text-4xl leading-tight font-bold text-dark-gray lg:text-[64px]">
            Queima de estoque Nike 🔥
          </h1>

          <p className="mt-6 text-base leading-relaxed text-dark-gray-2 lg:text-lg">
            Consequat culpa exercitation mollit nisi excepteur do do tempor laboris eiusmod irure
            consectetur.
          </p>

          <Link
            to="/produtos"
            className="mt-8 inline-flex h-[52px] items-center justify-center rounded-lg bg-primary px-10 text-base font-bold text-white transition-colors hover:bg-tertiary focus-visible:ring-2 focus-visible:ring-dark-gray focus-visible:outline-none"
          >
            Ver Ofertas
          </Link>
        </div>

        <div className="relative">
          {/* Malha de pontos decorativa do canto superior direito. */}
          <div
            aria-hidden="true"
            className="absolute -top-6 -right-2 hidden h-[150px] w-[150px] lg:block"
            style={{
              backgroundImage: 'radial-gradient(var(--color-warning) 1.5px, transparent 1.5px)',
              backgroundSize: '14px 14px',
              opacity: 0.5,
            }}
          />

          <Gallery
            images={images}
            width="640"
            height="520"
            indicators="dots"
            slideClassName="bg-transparent"
            fit="contain"
            className="relative z-10"
          />
        </div>
      </div>
    </section>
  )
}
