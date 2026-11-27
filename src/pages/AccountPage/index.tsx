import { Link, Navigate } from 'react-router-dom'
import Card from '../../components/Card'
import InfoList from '../../components/InfoList'
import { useStore } from '../../context/StoreContext'
import Layout from '../Layout'

/** Tela "Minhas Informações", só acessível com uma conta logada. */
export default function AccountPage() {
  const { account } = useStore()

  if (!account) return <Navigate to="/entrar" replace />

  return (
    <Layout>
      <div className="mx-auto w-full max-w-[720px] px-4 py-6 lg:py-14">
        <Card
          title="Minhas Informações"
          action={
            <Link
              to="/criar-conta"
              className="rounded text-base text-primary underline transition-colors hover:text-tertiary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              Editar
            </Link>
          }
        >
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
        </Card>
      </div>
    </Layout>
  )
}
