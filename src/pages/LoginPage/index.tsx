import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'
import SocialLogin from '../../components/SocialLogin'
import TextField from '../../components/TextField'
import AuthLayout from '../AuthLayout'

/** Tela de acesso à conta. */
export default function LoginPage() {
  const [login, setLogin] = useState('')
  const [senha, setSenha] = useState('')
  const navigate = useNavigate()
  const { signIn } = useStore()

  /*
   * Sem back-end, entrar apenas liga a conta de demonstração — a mesma pessoa
   * que aparece nas telas do Figma.
   */
  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    signIn(login.includes('@') ? { email: login } : undefined)
    navigate('/minhas-informacoes')
  }

  return (
    <AuthLayout>
      <div className="rounded bg-white p-8 lg:p-10">
        <h1 className="text-center text-[32px] leading-tight font-bold text-dark-gray lg:text-left">Acesse sua conta</h1>
        <p className="mt-2 text-center text-base text-dark-gray-2 lg:text-left">
          Novo cliente? Então registre-se{' '}
          <Link to="/cadastro" className="underline transition-colors hover:text-primary">
            aqui
          </Link>
          .
        </p>

        <form
          className="mt-8 flex flex-col gap-6"
          onSubmit={handleSubmit}
        >
          <TextField
            label="Login"
            required
            placeholder="Insira seu login ou email"
            value={login}
            onChange={setLogin}
          />
          <TextField
            label="Senha"
            type="password"
            required
            placeholder="Insira sua senha"
            value={senha}
            onChange={setSenha}
          />

          <Link
            to="/recuperar-senha"
            className="-mt-2 text-sm text-dark-gray-2 underline transition-colors hover:text-primary"
          >
            Esqueci minha senha
          </Link>

          <button
            type="submit"
            className="h-[52px] w-full rounded-lg bg-primary text-base font-bold text-white transition-colors hover:bg-tertiary focus-visible:ring-2 focus-visible:ring-dark-gray focus-visible:outline-none"
          >
            Acessar Conta
          </button>
        </form>

        <SocialLogin />
      </div>
    </AuthLayout>
  )
}
