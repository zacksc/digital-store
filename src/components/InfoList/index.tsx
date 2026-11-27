type InfoListProps = {
  title: string
  /** Pares rótulo/valor, como "Nome: Francisco Antonio Pereira". */
  items: { label: string; value: string }[]
}

/** Bloco de leitura usado na confirmação da compra e em "Minhas Informações". */
export default function InfoList({ title, items }: InfoListProps) {
  return (
    <div>
      <h2 className="text-base font-bold text-dark-gray-2">{title}</h2>
      <dl className="mt-4 flex flex-col gap-3">
        {items.map((item) => (
          <div key={item.label} className="flex flex-wrap items-baseline gap-2">
            <dt className="text-base text-light-gray">{item.label}:</dt>
            <dd className="text-base text-dark-gray-2">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
