import { Navigate } from 'react-router-dom'
import Card from '../../components/Card'
import InfoList from '../../components/InfoList'
import { useStore } from '../../context/StoreContext'
import Layout from '../Layout'

/**
 * Tela "Métodos de Pagamento", alcançada pelo menu da conta. O Figma não traz
 * esse desenho, então ela repete a caixa de leitura das outras telas da conta.
 */
export default function PaymentMethodsPage() {
  const { account } = useStore()

  if (!account) return <Navigate to="/entrar" replace />

  return (
    <Layout>
      <div className="mx-auto w-full max-w-[720px] px-4 py-6 lg:py-14">
        <Card title="Métodos de Pagamento">
          <InfoList
            title="Cartão de Crédito"
            items={[
              { label: 'Titular do Cartão', value: account.name.toUpperCase() },
              { label: 'Final', value: '********2020' },
            ]}
          />
        </Card>
      </div>
    </Layout>
  )
}
