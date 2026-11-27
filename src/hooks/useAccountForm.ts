import { useState } from 'react'
import { useStore } from '../context/StoreContext'
import type { Account } from '../types'

const VAZIO: Account = {
  name: '',
  cpf: '',
  email: '',
  phone: '',
  address: '',
  district: '',
  city: '',
  zip: '',
  complement: '',
}

/**
 * Campos de "Informações Pessoais" e "Informações de Entrega", compartilhados
 * pela criação de conta e pela finalização da compra. Quando já existe uma
 * conta logada, o formulário começa preenchido com os dados dela.
 */
export function useAccountForm() {
  const { account } = useStore()
  const [form, setForm] = useState<Account>(account ?? VAZIO)

  function update<K extends keyof Account>(field: K) {
    return (value: Account[K]) => setForm((current) => ({ ...current, [field]: value }))
  }

  return { form, update }
}
