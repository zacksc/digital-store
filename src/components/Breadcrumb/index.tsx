import { Fragment } from 'react'
import { Link } from 'react-router-dom'

export type Crumb = {
  label: string
  /** Sem `to`, o item é o atual e não vira link. */
  to?: string
}

type BreadcrumbProps = {
  items: Crumb[]
}

/** Trilha de navegação exibida acima do produto. */
export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Trilha de navegação">
      <ol className="flex flex-wrap items-center gap-2 text-xs text-dark-gray-3">
        {items.map((item, index) => (
          <Fragment key={item.label}>
            {index > 0 && <li aria-hidden="true">/</li>}
            <li>
              {item.to ? (
                <Link to={item.to} className="transition-colors hover:text-primary">
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page">{item.label}</span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  )
}
