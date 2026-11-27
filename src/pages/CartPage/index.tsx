import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/Button'
import Card from '../../components/Card'
import QuantityStepper from '../../components/QuantityStepper'
import { useStore } from '../../context/StoreContext'
import { colorName, formatPrice } from '../../utils/format'
import Layout from '../Layout'

/** Campo com botão OK usado pelo cupom e pelo cálculo de frete. */
function CampoComOk({
  title,
  placeholder,
  value,
  onChange,
  onSubmit,
  message,
}: {
  title: string
  placeholder: string
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  message?: string
}) {
  return (
    <Card>
      <h2 className="text-sm font-bold text-dark-gray-2">{title}</h2>

      <form
        className="mt-4"
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit()
        }}
      >
        <label className="sr-only" htmlFor={title}>
          {title}
        </label>
        <input
          id={title}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="h-[48px] w-full rounded bg-light-gray-3 px-4 text-base text-dark-gray-2 outline-none placeholder:text-light-gray focus-visible:ring-2 focus-visible:ring-primary"
        />

        <button
          type="submit"
          className="mt-3 h-[48px] w-full rounded bg-light-gray-3 text-base font-bold text-primary transition-colors hover:bg-light-gray-2 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          OK
        </button>
      </form>

      {message && <p className="mt-3 text-sm text-dark-gray-3">{message}</p>}
    </Card>
  )
}

/** Página do carrinho: itens, cupom, frete e resumo da compra. */
export default function CartPage() {
  const navigate = useNavigate()
  const {
    items,
    subtotal,
    discount,
    shipping,
    total,
    setQuantity,
    removeItem,
    applyCoupon,
    setShippingFromZip,
  } = useStore()

  const [cupom, setCupom] = useState('')
  const [cupomAviso, setCupomAviso] = useState('')
  const [cep, setCep] = useState('')
  const [cepAviso, setCepAviso] = useState('')

  const parcela = total / 10

  return (
    <Layout>
      <div className="mx-auto w-full max-w-[1440px] px-4 py-6 lg:px-25 lg:py-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <div className="flex flex-1 flex-col gap-6">
            <Card title="MEU CARRINHO">
              {items.length === 0 ? (
                <p className="py-6 text-center text-base text-dark-gray-3">
                  Seu carrinho está vazio.
                </p>
              ) : (
                <ul className="flex flex-col gap-8">
                  {items.map((item) => {
                    const unitario = item.priceDiscount ?? item.price
                    return (
                      <li key={item.key} className="border-b border-light-gray-2 pb-8 last:border-0 last:pb-0">
                        <div className="flex gap-4">
                          <img
                            src={item.image}
                            alt=""
                            aria-hidden="true"
                            width={88}
                            height={88}
                            className="h-[88px] w-[88px] shrink-0 rounded bg-secondary/40 object-contain"
                          />
                          <div className="min-w-0">
                            <p className="text-base font-bold text-dark-gray-2">{item.name}</p>
                            <p className="mt-3 text-sm text-light-gray">
                              Cor: <span className="text-dark-gray-2">{colorName(item.color)}</span>
                            </p>
                            <p className="mt-1 text-sm text-light-gray">
                              Tamanho: <span className="text-dark-gray-2">{item.size}</span>
                            </p>
                          </div>
                        </div>

                        <p className="mt-6 text-base text-dark-gray-2">QUANTIDADE</p>
                        <div className="mt-3">
                          <QuantityStepper
                            quantity={item.quantity}
                            onChange={(quantidade) => setQuantity(item.key, quantidade)}
                            label={`Quantidade de ${item.name}`}
                          />
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          className="mx-auto mt-3 block rounded text-sm text-dark-gray-2 underline transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                        >
                          Remover item
                        </button>

                        <dl className="mt-6 flex flex-col gap-4">
                          <div className="flex items-center justify-between gap-4">
                            <dt className="text-base text-dark-gray-2">UNITÁRIO</dt>
                            <dd className="flex items-baseline gap-3">
                              {item.priceDiscount !== undefined && (
                                <span className="text-sm text-light-gray-2 line-through">
                                  {formatPrice(item.price)}
                                </span>
                              )}
                              <span className="text-lg font-bold text-dark-gray-2">
                                {formatPrice(unitario)}
                              </span>
                            </dd>
                          </div>

                          <div className="flex items-center justify-between gap-4">
                            <dt className="text-base text-dark-gray-2">TOTAL</dt>
                            <dd className="flex items-baseline gap-3">
                              {item.priceDiscount !== undefined && (
                                <span className="text-sm text-light-gray-2 line-through">
                                  {formatPrice(item.price * item.quantity)}
                                </span>
                              )}
                              <span className="text-lg font-bold text-dark-gray-2">
                                {formatPrice(unitario * item.quantity)}
                              </span>
                            </dd>
                          </div>
                        </dl>
                      </li>
                    )
                  })}
                </ul>
              )}
            </Card>
          </div>

          <div className="flex w-full flex-col gap-6 lg:w-[400px] lg:shrink-0">
            <CampoComOk
              title="Cupom de desconto"
              placeholder="Insira seu código"
              value={cupom}
              onChange={setCupom}
              onSubmit={() =>
                setCupomAviso(
                  applyCoupon(cupom)
                    ? 'Cupom aplicado: R$ 30,00 de desconto.'
                    : 'Cupom inválido.',
                )
              }
              message={cupomAviso}
            />

            <CampoComOk
              title="Calcular frete"
              placeholder="Insira seu CEP"
              value={cep}
              onChange={setCep}
              onSubmit={() =>
                setCepAviso(
                  setShippingFromZip(cep) ? 'Frete calculado.' : 'Informe um CEP com 8 dígitos.',
                )
              }
              message={cepAviso}
            />

            <Card title="RESUMO">
              <dl className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-base text-dark-gray-3">Subtotal:</dt>
                  <dd className="text-base text-dark-gray-2">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-base text-dark-gray-3">Frete:</dt>
                  <dd className="text-base text-dark-gray-2">{formatPrice(shipping)}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-base text-dark-gray-3">Desconto:</dt>
                  <dd className="text-base text-dark-gray-2">{formatPrice(discount)}</dd>
                </div>
              </dl>

              <hr className="my-6 border-light-gray-2" />

              <div className="flex items-start justify-between gap-4">
                <p className="text-lg font-bold text-dark-gray">Total</p>
                <div className="text-right">
                  <p className="text-lg font-bold text-primary">{formatPrice(total)}</p>
                  <p className="mt-1 text-xs text-light-gray">
                    ou 10x de {formatPrice(parcela)} sem juros
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Faixa de fechamento, fixa no rodapé do conteúdo como no Figma. */}
      <div className="bg-page px-4 pb-8 lg:px-25">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="flex items-start justify-between gap-4">
            <p className="text-lg font-bold text-dark-gray">Total</p>
            <div className="text-right">
              <p className="text-lg font-bold text-primary">{formatPrice(total)}</p>
              <p className="mt-1 text-xs text-light-gray">
                ou 10x de {formatPrice(parcela)} sem juros
              </p>
            </div>
          </div>

          <div className="mt-6 flex lg:justify-end">
            <Button
              variant="warning"
              className="w-full lg:w-[260px]"
              onClick={() => navigate('/finalizar-compra')}
              disabled={items.length === 0}
            >
              Continuar
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  )
}
