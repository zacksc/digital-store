import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SocialLogin from '../../components/SocialLogin'
import TextField from '../../components/TextField'
import AuthLayout from '../AuthLayout'

/** Tela de criação de conta. */
export default function SignUpPage() {
  const [email, setEmail] = useState('')
  const navigate = useNavigate()

  return (
    <AuthLayout>
      <div className="rounded bg-white p-8 lg:p-10">
        <h1 className="text-center text-[32px] leading-tight font-bold text-dark-gray lg:text-left">Crie sua conta</h1>
        <p className="mt-2 text-center text-base text-dark-gray-2 lg:text-left">
          Já possui uma conta? Entre{' '}
          <Link to="/entrar" className="underline transition-colors hover:text-primary">
            aqui
          </Link>
          .
        </p>

        <form
          className="mt-8 flex flex-col gap-6"
          onSubmit={(event) => {
            event.preventDefault()
            navigate('/criar-conta')
          }}
        >
          <TextField
            label="Email"
            type="email"
            required
            placeholder="Insira seu email"
            value={email}
            onChange={setEmail}
          />

          <button
            type="submit"
            className="h-[52px] w-full rounded-lg bg-primary text-base font-bold text-white transition-colors hover:bg-tertiary focus-visible:ring-2 focus-visible:ring-dark-gray focus-visible:outline-none"
          >
            Criar Conta
          </button>
        </form>

        <SocialLogin />
      </div>
    </AuthLayout>
  )
}
