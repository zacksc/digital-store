import { useState } from 'react'
import { Link } from 'react-router-dom'
import kSwiss from '../../assets/produtos/k-swiss-v8.webp'
import airForce from '../../assets/produtos/nike-air-force-1.webp'

/*
 * Recortes exportados do arquivo do Figma. São imagens sem fundo, para o tênis
 * aparecer direto sobre o cinza do banner, como no design.
 */
const SLIDES = [
  { src: airForce, alt: 'Nike Air Force 1 branco com detalhes vermelhos' },
  { src: kSwiss, alt: 'K-Swiss V8 branco com detalhes azuis e laranja' },
]

/* O Figma mostra quatro indicadores, mesmo com menos imagens no slide. */
const INDICADORES = 4

type DotsProps = {
  atual: number
  onSelect: (indice: number) => void
  className?: string
}

/** Indicadores em ponto do banner. */
function Dots({ atual, onSelect, className = '' }: DotsProps) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      {Array.from({ length: INDICADORES }, (_, indice) => (
        <button
          key={indice}
          type="button"
          onClick={() => onSelect(indice)}
          aria-label={`Ir para o banner ${indice + 1}`}
          aria-current={indice === atual}
          className={`h-[10px] w-[10px] rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none ${
            indice === atual ? 'bg-primary' : 'bg-light-gray-2'
          }`}
        />
      ))}
    </div>
  )
}

/**
 * Banner principal da home. No celular a imagem vem primeiro, com o texto
 * centralizado abaixo e os indicadores no fim; no desktop o texto fica à
 * esquerda e a imagem à direita.
 */
export default function Hero() {
  const [atual, setAtual] = useState(0)
  const slide = SLIDES[atual % SLIDES.length]

  return (
    <section className="relative overflow-hidden bg-light-gray-3">
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-6 px-4 pt-6 pb-10 lg:grid-cols-2 lg:gap-4 lg:px-25 lg:py-20">
        <div className="order-2 max-w-[520px] text-center lg:order-1 lg:text-left">
          <p className="text-sm font-bold text-primary lg:text-base lg:text-warning">
            Melhores ofertas personalizadas
          </p>

          <h1 className="mt-3 text-4xl leading-tight font-bold text-dark-gray lg:mt-4 lg:text-[64px]">
            Queima de estoque Nike 🔥
          </h1>

          <p className="mt-4 text-base leading-relaxed text-dark-gray-2 lg:mt-6 lg:text-lg">
            Consequat culpa exercitation mollit nisi excepteur do do tempor laboris eiusmod irure
            consectetur.
          </p>

          <Link
            to="/produtos"
            className="mt-6 inline-flex h-[52px] w-full items-center justify-center rounded-lg bg-primary px-10 text-base font-bold text-white transition-colors hover:bg-tertiary focus-visible:ring-2 focus-visible:ring-dark-gray focus-visible:outline-none lg:mt-8 lg:w-auto"
          >
            Ver Ofertas
          </Link>
        </div>

        <div className="relative order-1 lg:order-2">
          {/* Malha de pontos decorativa do canto superior direito. */}
          <div
            aria-hidden="true"
            className="absolute -top-2 right-0 h-[110px] w-[110px] lg:-top-4 lg:h-[150px] lg:w-[150px]"
            style={{
              backgroundImage: 'radial-gradient(var(--color-warning) 1.5px, transparent 1.5px)',
              backgroundSize: '14px 14px',
              opacity: 0.45,
            }}
          />

          <img
            src={slide.src}
            alt={slide.alt}
            className="relative z-10 mx-auto h-[220px] w-auto object-contain lg:h-[506px]"
          />

          <Dots atual={atual} onSelect={setAtual} className="mt-8 hidden lg:flex" />
        </div>

        <Dots atual={atual} onSelect={setAtual} className="order-3 pt-2 lg:hidden" />
      </div>
    </section>
  )
}
