# Digital Store

Projeto final de Front-end do **Geração Tech 4.0** — uma loja de tênis construída
em React a partir da documentação e do design do *Digital Store / Drip Store*.

🔗 **Demo:** <https://digital-store-lemon-zeta.vercel.app>

## Tecnologias

- **React 19** com **TypeScript**
- **Vite** para build e servidor de desenvolvimento
- **React Router DOM** para as rotas
- **Tailwind CSS v4** para estilos, com a paleta oficial do projeto em `src/index.css`

## Como rodar o projeto

Pré-requisito: Node.js 20 ou superior.

```bash
git clone https://github.com/<usuario>/digital-store.git
cd digital-store
npm install
npm run dev
```

O site fica disponível em <http://localhost:5173>.

| Comando | O que faz |
|---|---|
| `npm run dev` | Sobe o servidor de desenvolvimento |
| `npm run build` | Checa os tipos e gera a build de produção em `dist/` |
| `npm run preview` | Serve localmente a build de produção |
| `npm run lint` | Roda o linter |

## Rotas

| Rota | Página |
|---|---|
| `/` | Página inicial |
| `/produtos` | Listagem de produtos (aceita `?filter=termo`) |
| `/product/:id` | Visualização do produto |

A rota `/products` responde à mesma página de listagem, porque a documentação
usa os dois caminhos em pontos diferentes.

## Estrutura de pastas

```
src/
├── assets/            # SVGs (logo, setas, ícones de redes sociais)
├── components/        # Componentes reutilizáveis, um por pasta
│   ├── BuyBox/
│   ├── FilterGroup/
│   ├── Footer/
│   ├── FooterInformations/
│   ├── Gallery/
│   ├── Header/
│   ├── Logo/
│   ├── ProductCard/
│   ├── ProductDetails/
│   ├── ProductListing/
│   ├── ProductOptions/
│   ├── ScrollToTop/
│   └── Section/
├── data/              # Catálogo de produtos e opções de filtro
├── pages/             # Uma pasta por página, mais o Layout
│   ├── HomePage/
│   ├── Layout/
│   ├── ProductListingPage/
│   └── ProductViewPage/
├── utils/             # Formatação de preço
├── types.ts           # Tipos compartilhados
├── App.tsx            # Definição das rotas
└── main.tsx           # Ponto de entrada
```

## Componentes

| Componente | Responsabilidade |
|---|---|
| `<Layout />` | Envolve as páginas com `<Header />` e `<Footer />` via `children` |
| `<Logo />` | Logomarca 253x44, nas versões do cabeçalho e do rodapé |
| `<Header />` | Logo, busca, acesso à conta, carrinho e navegação principal |
| `<Footer />` | Descrição, redes sociais e colunas de informações |
| `<FooterInformations />` | Coluna de links do rodapé (`title`, `informations`) |
| `<Section />` | Título (`left`/`center`), link opcional e `children` |
| `<ProductCard />` | Imagem, nome, preço e preço com desconto |
| `<ProductListing />` | Grade de `<ProductCard />` a partir de `products` |
| `<Gallery />` | Slide com setas e miniaturas opcionais (`showThumbs`) |
| `<FilterGroup />` | Grupo de filtros (`title`, `inputType`, `options`) |
| `<ProductOptions />` | Variações em `square`/`circle` e `text`/`color` |
| `<BuyBox />` | Nome, referência, avaliação, preços, descrição e CTA |
| `<ProductDetails />` | Compõe `<Gallery />` e `<BuyBox />` na página do produto |

## Funcionalidades

- **Busca** no cabeçalho redireciona para `/produtos?filter=<termo>` ao clicar na
  lupa ou pressionar Enter, e filtra os produtos pelo nome.
- **Filtros** por marca, categoria, gênero e estado, combináveis entre si.
- **Ordenação** por menor ou maior preço, considerando o preço com desconto
  quando ele existe.
- **Contador dinâmico** no título da listagem, que acompanha os filtros aplicados.
- **Galeria** com setas desabilitadas nos extremos e miniaturas clicáveis, com
  borda `primary` na miniatura ativa.
- **Seleção de tamanho e cor** na página do produto, com borda `primary` na opção
  escolhida.
- **Layout responsivo**, do celular ao desktop, com menu recolhido em telas menores.
- **Acessibilidade**: navegação por teclado com foco visível, rótulos nos campos e
  botões, estrutura semântica de cabeçalhos e respeito a `prefers-reduced-motion`.

## Paleta

Definida em `src/index.css` como tokens do Tailwind, seguindo a documentação:
`primary #C92071`, `secondary #B5B6F2`, `tertiary #991956`, `error #EE4266`,
`success #52CA76`, `warning #F6AA1C` e a escala de cinzas de `dark-gray #1F1F1F`
a `light-gray-3 #F5F5F5`.

## Dados

O catálogo fica em `src/data/products.ts`. O consumo de API é opcional na
documentação, então os dados são locais e tipados — trocar por uma chamada HTTP
exige mudar apenas esse arquivo.

## Autoria

Ezequiel Santos Coutinho — Geração Tech 4.0, turma online.
