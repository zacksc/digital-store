import { Link } from 'react-router-dom'

type SpecialOfferProps = {
  image: string
  eyebrow: string
  title: string
  description: string
  href: string
}

/** Faixa de oferta especial exibida entre os produtos e o rodapé. */
export default function SpecialOffer({
  image,
  eyebrow,
  title,
  description,
  href,
}: SpecialOfferProps) {
  return (
    <section className="bg-white">
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-8 px-4 py-12 lg:grid-cols-2 lg:gap-16 lg:px-25 lg:py-20">
        <div className="relative flex justify-center">
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/40"
          />
          <img
            src={image}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="relative z-10 max-h-[320px] w-auto object-contain"
          />
        </div>

        <div className="max-w-[520px]">
          <p className="text-base font-bold text-warning">{eyebrow}</p>
          <h2 className="mt-3 text-3xl leading-tight font-bold text-dark-gray lg:text-[40px]">
            {title}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-dark-gray-2">{description}</p>

          <Link
            to={href}
            className="mt-8 inline-flex h-[52px] items-center justify-center rounded-lg bg-primary px-10 text-base font-bold text-white transition-colors hover:bg-tertiary focus-visible:ring-2 focus-visible:ring-dark-gray focus-visible:outline-none"
          >
            Ver Oferta
          </Link>
        </div>
      </div>
    </section>
  )
}
