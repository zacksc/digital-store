/** Formata um número como moeda brasileira: 149.9 -> "R$ 149,90". */
export function formatPrice(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}
