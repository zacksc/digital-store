type SocialLoginProps = {
  label?: string
}

/** Atalhos de acesso por Google e Facebook exibidos abaixo do botão principal. */
export default function SocialLogin({ label = 'Ou faça login com' }: SocialLoginProps) {
  return (
    <div className="mt-6 flex flex-col items-center gap-4">
      <span className="text-base text-dark-gray-2">{label}</span>

      <div className="flex items-center gap-6">
      <button
        type="button"
        aria-label="Entrar com Google"
        className="rounded transition-opacity hover:opacity-70 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.4a5.5 5.5 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.6-5.2 3.6-8.8Z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3a7.2 7.2 0 0 1-10.7-3.8H1.4v3.1A12 12 0 0 0 12 24Z"
          />
          <path fill="#FBBC05" d="M5.4 14.3a7.1 7.1 0 0 1 0-4.6V6.6H1.4a12 12 0 0 0 0 10.8l4-3.1Z" />
          <path
            fill="#EA4335"
            d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.5-3.5A12 12 0 0 0 1.4 6.6l4 3.1A7.2 7.2 0 0 1 12 4.8Z"
          />
        </svg>
      </button>

      <button
        type="button"
        aria-label="Entrar com Facebook"
        className="rounded transition-opacity hover:opacity-70 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="12" fill="#1877F2" />
          <path
            fill="#fff"
            d="M16.1 15.5l.5-3.5h-3.3V9.8c0-.9.5-1.8 2-1.8h1.5V5c-.9-.1-1.8-.2-2.7-.2-2.8 0-4.6 1.7-4.6 4.7V12H6.5v3.5h3v8.3a12 12 0 0 0 3.8 0v-8.3h2.8Z"
          />
        </svg>
      </button>
      </div>
    </div>
  )
}
