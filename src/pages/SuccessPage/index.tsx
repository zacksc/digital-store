import { Navigate, useParams } from 'react-router-dom'
import Button from '../../components/Button'
import Card from '../../components/Card'
import InfoList from '../../components/InfoList'
import { useStore } from '../../context/StoreContext'
import { formatPrice } from '../../utils/format'
import Layout from '../Layout'

/** Tela mostrada depois do pagamento, com o resumo do pedido fechado. */
export default function SuccessPage() {
  const { id } = useParams<{ id: string }>()
  const { orders } = useStore()
  const pedido = orders.find((order) => order.id === id) ?? orders[0]

  // Sem pedido para mostrar, não há o que confirmar.
  if (!pedido) return <Navigate to="/" replace />

  const { account } = pedido
  const parcela = pedido.total / 10

  return (
    <Layout>
      <div className="mx-auto w-full max-w-[720px] px-4 py-6 lg:py-14">
        <Card>
          <p className="text-center text-5xl" aria-hidden="true">
            🎉
          </p>
          <h1 className="mt-4 text-center text-2xl leading-tight font-bold text-dark-gray lg:text-3xl">
            Compra Realizada com sucesso!
          </h1>

          <hr className="my-6 border-light-gray-2" />

          <InfoList
            title="Informações Pessoais"
            items={[
              { label: 'Nome', value: account.name },
              { label: 'CPF', value: account.cpf },
              { label: 'Email', value: account.email },
              { label: 'Celular', value: account.phone },
            ]}
          />

          <hr className="my-6 border-light-gray-2" />

          <InfoList
            title="Informações de Entrega"
            items={[
              { label: 'Endereço', value: account.address },
              { label: 'Bairro', value: account.district },
              { label: 'Cidade', value: account.city },
              { label: 'CEP', value: account.zip },
            ]}
          />

          <hr className="my-6 border-light-gray-2" />

          <InfoList
            title="Informações de Pagamento"
            items={[
              { label: 'Titular do Cartão', value: account.name.toUpperCase() },
              { label: 'Final', value: '********2020' },
            ]}
          />

          <hr className="my-6 border-light-gray-2" />

          <h2 className="text-base font-bold text-dark-gray-2">Resumo da compra</h2>
          <ul className="mt-4 flex flex-col gap-4">
            {pedido.items.map((item) => (
              <li key={item.key} className="flex gap-4">
                <img
                  src={item.image}
                  alt=""
                  aria-hidden="true"
                  width={60}
                  height={60}
                  className="h-[60px] w-[60px] shrink-0 rounded bg-secondary/40 object-contain"
                />
                <p className="text-base font-bold text-dark-gray-2">
                  {item.name}
                  {item.quantity > 1 && ` (${item.quantity})`}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded bg-warning/10 px-4 py-4">
            <div className="flex items-start justify-between gap-4">
              <p className="text-lg font-bold text-dark-gray">Total</p>
              <p className="text-lg font-bold text-dark-gray">{formatPrice(pedido.total)}</p>
            </div>
            <p className="mt-1 text-right text-xs text-light-gray">
              ou 10x de {formatPrice(parcela)} sem juros
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="mx-auto mt-6 block rounded text-base text-dark-gray-2 underline transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            Imprimir Recibo
          </button>
        </Card>

        <Button variant="warning" to="/" className="mt-6 w-full">
          Voltar para Home
        </Button>
      </div>
    </Layout>
  )
}
