import { Link } from 'react-router-dom'
import type { FooterInformation } from '../../types'

type FooterInformationsProps = {
  title: string
  informations: FooterInformation[]
}

/**
 * Coluna de informações do rodapé. A lista é renderizada dinamicamente a partir
 * do array recebido em `informations`.
 */
export default function FooterInformations({ title, informations }: FooterInformationsProps) {
  return (
    <div>
      <h3 className="mb-6 text-base font-bold text-white">{title}</h3>
      <ul className="flex flex-col gap-3">
        {informations.map((information) => (
          <li key={information.text}>
            <Link
              to={information.link}
              className="text-sm text-white transition-colors hover:text-secondary"
            >
              {information.text}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
