import { Link } from 'react-router-dom'
import Card from '../../components/Card'
import { useStore } from '../../context/StoreContext'
import type { OrderStatus } from '../../types'
import Layout from '../Layout'

/** Cor de cada situação, conforme a paleta do Figma. */
const STATUS_CLASSES: Record<OrderStatus, string> = {
  'Produto em trânsito': 'text-warning',
  Finalizado: 'text-light-gray',
  Cancelado: 'text-error',
}

/** Lista dos pedidos da conta logada. */
export default function OrdersPage() {
  const { orders } = useStore()

  return (
    <Layout>
      <div className="mx-auto w-full max-w-[1120px] px-4 py-6 lg:py-14">
        <Card title="Meus Pedidos">
          {orders.length === 0 ? (
            <p className="py-6 text-center text-base text-dark-gray-3">
              Você ainda não fez nenhum pedido.{' '}
              <Link to="/produtos" className="text-primary underline">
                Ver produtos
              </Link>
              .
            </p>
          ) : (
            <ul className="flex flex-col">
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="border-b border-light-gray-2 py-6 first:pt-0 last:border-0 last:pb-0"
                >
                  <div className="flex gap-4">
                    <img
                      src={order.items[0]?.image}
                      alt=""
                      aria-hidden="true"
                      width={76}
                      height={76}
                      className="h-[76px] w-[76px] shrink-0 rounded bg-secondary/40 object-contain"
                    />
                    <div className="min-w-0">
                      <p className="text-xs tracking-wide text-light-gray">
                        Pedido nº {order.number}
                      </p>
                      <p className="mt-1 text-base font-bold text-dark-gray-2">
                        {order.items[0]?.name}
                        {order.items.length > 1 && ` e mais ${order.items.length - 1} item(ns)`}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 flex items-center justify-between gap-4">
                    <span className="text-base text-dark-gray-2">STATUS</span>
                    <span className={`text-base font-bold ${STATUS_CLASSES[order.status]}`}>
                      {order.status}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </Layout>
  )
}
