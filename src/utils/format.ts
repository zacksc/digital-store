/** Formata um número como moeda brasileira: 149.9 -> "R$ 149,90". */
export function formatPrice(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

/*
 * Nomes das cores usadas no catálogo. As variações são guardadas em
 * hexadecimal para pintar os círculos da página do produto, mas no carrinho e
 * no pedido o cliente precisa ler o nome.
 */
const NOMES_DE_COR: Record<string, string> = {
  '#1F1F1F': 'Preto',
  '#474747': 'Grafite',
  '#52CA76': 'Verde',
  '#6A9EFF': 'Azul',
  '#8F8F8F': 'Cinza',
  '#991956': 'Vinho',
  '#B5B6F2': 'Lilás',
  '#C92071': 'Rosa',
  '#CCCCCC': 'Cinza claro',
  '#EE4266': 'Vermelho',
  '#F6AA1C': 'Amarelo',
  '#FFFFFF': 'Branco',
}

/** Traduz o hexadecimal de uma variação para o nome mostrado ao cliente. */
export function colorName(hex: string): string {
  return NOMES_DE_COR[hex.toUpperCase()] ?? hex
}

/** Tira acentos e caixa alta, para comparar textos de busca. */
export function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}
