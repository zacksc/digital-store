import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/Button'
import Card from '../../components/Card'
import Choice from '../../components/Choice'
import FormField from '../../components/FormField'
import { useStore } from '../../context/StoreContext'
import { useAccountForm } from '../../hooks/useAccountForm'
import { formatPrice } from '../../utils/format'
import Layout from '../Layout'

type Pagamento = 'cartao' | 'boleto'

/** Tela de finalização da compra: dados pessoais, entrega, pagamento e resumo. */
export default function CheckoutPage() {
  const navigate = useNavigate()
  const { items, subtotal, shipping, discount, total, checkout } = useStore()
  const { form, update } = useAccountForm()

  const [pagamento, setPagamento] = useState<Pagamento>('cartao')
  const [cartao, setCartao] = useState({ nome: '', numero: '', validade: '', cvv: '' })

  const parcela = total / 10

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (items.length === 0) return
    const pedido = checkout(form)
    navigate(`/compra-realizada/${pedido.id}`)
  }

  const resumo = (
    <>
      <ul className="flex flex-col gap-4">
        {items.map((item) => (
          <li key={item.key} className="flex gap-4">
            <img
              src={item.image}
              alt=""
              aria-hidden="true"
              width={60}
              height={60}
              className="h-[60px] w-[60px] shrink-0 rounded bg-secondary/40 object-contain"
            />
            <p className="text-sm font-bold text-dark-gray-2">
              {item.name}
              {item.quantity > 1 && ` (${item.quantity})`}
            </p>
          </li>
        ))}
      </ul>

      <hr className="my-6 border-light-gray-2" />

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

      <div className="mt-6 rounded bg-warning/10 px-4 py-4">
        <div className="flex items-start justify-between gap-4">
          <p className="text-lg font-bold text-dark-gray">Total</p>
          <p className="text-lg font-bold text-dark-gray">{formatPrice(total)}</p>
        </div>
        <p className="mt-1 text-right text-xs text-light-gray">
          ou 10x de {formatPrice(parcela)} sem juros
        </p>
      </div>
    </>
  )

  return (
    <Layout>
      <form onSubmit={handleSubmit}>
        <div className="mx-auto w-full max-w-[1440px] px-4 py-6 lg:px-25 lg:py-14">
          <h1 className="mb-6 text-lg font-bold text-dark-gray-2 lg:text-2xl">Finalizar Compra</h1>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
            <div className="flex flex-1 flex-col gap-6">
              <Card title="Informações Pessoais">
                <div className="grid gap-4 lg:grid-cols-2">
                  <FormField
                    label="Nome Completo"
                    placeholder="Insira seu nome"
                    required
                    value={form.name}
                    onChange={update('name')}
                  />
                  <FormField
                    label="CPF"
                    placeholder="Insira seu CPF"
                    required
                    value={form.cpf}
                    onChange={update('cpf')}
                  />
                  <FormField
                    label="E-mail"
                    type="email"
                    placeholder="Insira seu email"
                    required
                    value={form.email}
                    onChange={update('email')}
                  />
                  <FormField
                    label="Celular"
                    type="tel"
                    placeholder="Insira seu celular"
                    required
                    value={form.phone}
                    onChange={update('phone')}
                  />
                </div>
              </Card>

              <Card title="Informações de Entrega">
                <div className="grid gap-4 lg:grid-cols-2">
                  <FormField
                    label="Endereço"
                    placeholder="Insira seu endereço"
                    required
                    wide
                    value={form.address}
                    onChange={update('address')}
                  />
                  <FormField
                    label="Bairro"
                    placeholder="Insira seu bairro"
                    required
                    value={form.district}
                    onChange={update('district')}
                  />
                  <FormField
                    label="Cidade"
                    placeholder="Insira sua cidade"
                    required
                    value={form.city}
                    onChange={update('city')}
                  />
                  <FormField
                    label="CEP"
                    placeholder="Insira seu CEP"
                    required
                    value={form.zip}
                    onChange={update('zip')}
                  />
                  <FormField
                    label="Complemento"
                    placeholder="Insira complemento"
                    value={form.complement}
                    onChange={update('complement')}
                  />
                </div>
              </Card>

              <Card title="Informações de Pagamento">
                <fieldset className="border-0 p-0">
                  <legend className="mb-4 text-sm font-bold text-dark-gray-2">
                    Forma de Pagamento
                  </legend>
                  <div className="flex flex-col gap-3">
                    <Choice
                      type="radio"
                      name="forma-de-pagamento"
                      value="cartao"
                      checked={pagamento === 'cartao'}
                      onChange={() => setPagamento('cartao')}
                    >
                      Cartão de Crédito
                    </Choice>
                    <Choice
                      type="radio"
                      name="forma-de-pagamento"
                      value="boleto"
                      checked={pagamento === 'boleto'}
                      onChange={() => setPagamento('boleto')}
                    >
                      Boleto Bancário
                    </Choice>
                  </div>
                </fieldset>

                {pagamento === 'cartao' && (
                  <div className="mt-6 grid gap-4 lg:grid-cols-2">
                    <FormField
                      label="Nome do Cartão"
                      placeholder="Insira o nome do Cartão"
                      required
                      value={cartao.nome}
                      onChange={(value) => setCartao({ ...cartao, nome: value })}
                    />
                    <FormField
                      label="Data o Número do Cartão"
                      placeholder="Insira número do Cartão"
                      required
                      value={cartao.numero}
                      onChange={(value) => setCartao({ ...cartao, numero: value })}
                    />
                    <FormField
                      label="Data de validade do Cartão"
                      placeholder="Insira a validade do Cartão"
                      required
                      value={cartao.validade}
                      onChange={(value) => setCartao({ ...cartao, validade: value })}
                    />
                    <FormField
                      label="CVV"
                      placeholder="CVV"
                      required
                      value={cartao.cvv}
                      onChange={(value) => setCartao({ ...cartao, cvv: value })}
                    />
                  </div>
                )}
              </Card>
            </div>

            <div className="w-full lg:w-[400px] lg:shrink-0">
              <Card title="RESUMO">
                {resumo}

                <Button variant="warning" type="submit" className="mt-6 w-full">
                  Realizar Pagamento
                </Button>
              </Card>
            </div>
          </div>
        </div>

        {/* Faixa de fechamento repetida no fim da página, como no Figma. */}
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
              <Button variant="warning" type="submit" className="w-full lg:w-[260px]">
                Realizar Pagamento
              </Button>
            </div>
          </div>
        </div>
      </form>
    </Layout>
  )
}
