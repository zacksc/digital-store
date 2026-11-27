import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/Button'
import Card from '../../components/Card'
import Choice from '../../components/Choice'
import FormField from '../../components/FormField'
import { useStore } from '../../context/StoreContext'
import { useAccountForm } from '../../hooks/useAccountForm'
import Layout from '../Layout'

/** Formulário completo de criação de conta, segundo passo do cadastro. */
export default function SignUpFormPage() {
  const navigate = useNavigate()
  const { signIn } = useStore()
  const { form, update } = useAccountForm()
  const [novidades, setNovidades] = useState(true)

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    signIn(form)
    navigate('/minhas-informacoes')
  }

  return (
    <Layout>
      <form onSubmit={handleSubmit}>
        <div className="mx-auto w-full max-w-[1120px] px-4 py-6 lg:py-14">
          <h1 className="mb-6 text-center text-2xl font-bold text-dark-gray lg:text-3xl">
            Criar Conta
          </h1>

          <div className="flex flex-col gap-6">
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

            <Choice
              type="checkbox"
              checked={novidades}
              onChange={() => setNovidades((atual) => !atual)}
              className="items-start"
            >
              Quero receber por email ofertas e novidades das lojas da Digital Store. A frequência
              de envios pode variar de acordo com a interação do cliente.
            </Choice>

            <Button type="submit" className="w-full">
              Criar Conta
            </Button>
          </div>
        </div>
      </form>
    </Layout>
  )
}
