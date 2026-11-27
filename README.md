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
| `/categorias` | Categorias da loja |
| `/entrar` | Acesse sua conta |
| `/cadastro` | Crie sua conta (primeiro passo, só o e-mail) |
| `/criar-conta` | Formulário completo de criação de conta |
| `/carrinho` | Meu carrinho |
| `/finalizar-compra` | Finalizar compra |
| `/compra-realizada/:id` | Confirmação da compra |
| `/meus-pedidos` | Meus pedidos |
| `/minhas-informacoes` | Minhas informações |
| `/metodos-de-pagamento` | Métodos de pagamento |

A rota `/products` responde à mesma página de listagem, porque a documentação
usa os dois caminhos em pontos diferentes.

## Estado da loja

Carrinho, conta e pedidos ficam em `src/context/StoreContext.tsx` e são salvos
no `localStorage`, já que o projeto não tem back-end. Entrar em `/entrar` liga a
conta de demonstração — a mesma pessoa que aparece nas telas do Figma — e é o
que destrava o menu da conta, "Meus Pedidos" e "Minhas Informações".
O cupom aceito na demonstração é `DIGITAL30` (R$ 30,00); o frete é grátis para
CEPs que começam com 60 e R$ 25,00 nos demais.

## Estrutura de pastas

```
src/
├── assets/            # SVGs e imagens exportadas do Figma
├── components/        # Componentes reutilizáveis, um por pasta
│   ├── Breadcrumb/        ├── Gallery/
│   ├── BuyBox/            ├── Header/
│   ├── Button/            ├── InfoList/
│   ├── Card/              ├── Logo/
│   ├── CartMenu/          ├── MobileMenu/
│   ├── CategoryCircles/   ├── ProductCard/
│   ├── Choice/            ├── ProductDetails/
│   ├── CollectionCard/    ├── ProductListing/
│   ├── FilterGroup/       ├── ProductOptions/
│   ├── Footer/            ├── QuantityStepper/
│   ├── FooterInformations/├── ScrollToTop/
│   ├── FormField/         ├── Section/
│   ├── Hero/              ├── SocialLogin/
│   ├── icons/             └── SpecialOffer/
├── context/           # StoreContext: carrinho, conta e pedidos
├── data/              # Catálogo de produtos e opções de filtro
├── hooks/             # useAccountForm, campos de conta e entrega
├── pages/             # Uma pasta por página, mais o Layout
│   ├── AccountPage/       ├── Layout/
│   ├── AuthLayout/        ├── LoginPage/
│   ├── CartPage/          ├── OrdersPage/
│   ├── CategoriesPage/    ├── PaymentMethodsPage/
│   ├── CheckoutPage/      ├── ProductListingPage/
│   ├── HomePage/          ├── ProductViewPage/
│   ├── SignUpFormPage/    ├── SignUpPage/
│   └── SuccessPage/
├── utils/             # Formatação de preço, nome de cor e busca sem acento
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
| `<CollectionCard />` | Cartão de coleção da home, com selo de desconto e "Comprar" |
| `<MobileMenu />` | Menu lateral do celular, com a variação de conta logada |
| `<CartMenu />` | Mini-carrinho aberto pelo ícone do cabeçalho |
| `<Button />` | Botão nas variações desenhadas na prancha "Buttons" |
| `<Choice />` | Caixa de seleção e botão de rádio no desenho do Figma |
| `<Card />` | Caixa branca das páginas internas |
| `<QuantityStepper />` | Controle de quantidade do carrinho |
| `<FormField />` | Campo de formulário com rótulo em negrito |
| `<InfoList />` | Bloco de leitura rótulo/valor das telas de conta |

## Funcionalidades

- **Busca** no cabeçalho redireciona para `/produtos?filter=<termo>` ao clicar na
  lupa ou pressionar Enter, e filtra por nome, tipo, marca e categoria, sem
  diferenciar acentos.
- **Filtros** por marca, categoria, gênero e estado, combináveis entre si.
- **Ordenação** por menor ou maior preço, considerando o preço com desconto
  quando ele existe.
- **Contador dinâmico** no título da listagem, que acompanha os filtros aplicados.
- **Galeria** com setas desabilitadas nos extremos e miniaturas clicáveis, com
  borda `primary` na miniatura ativa.
- **Seleção de tamanho e cor** na página do produto, com borda `primary` na opção
  escolhida.
- **Carrinho completo**: mini-carrinho no cabeçalho, página do carrinho com
  quantidade, cupom e frete, finalização da compra e tela de confirmação.
- **Conta**: criação de conta em duas etapas, "Meus Pedidos" e
  "Minhas Informações".
- **Layout responsivo**, do celular ao desktop. No celular o cabeçalho segue o
  Figma — menu lateral, logo no centro, busca que abre e carrinho com o selo da
  quantidade — e os filtros da listagem ficam em uma gaveta.
- **Acessibilidade**: navegação por teclado com foco visível, rótulos nos campos e
  botões, estrutura semântica de cabeçalhos e respeito a `prefers-reduced-motion`.

## Paleta

Definida em `src/index.css` como tokens do Tailwind, seguindo a documentação:
`primary #C92071`, `secondary #B5B6F2`, `tertiary #991956`, `error #EE4266`,
`success #52CA76`, `warning #F6AA1C` e a escala de cinzas de `dark-gray #1F1F1F`
a `light-gray-3 #F5F5F5`.

Três cores aparecem nas telas do Figma sem estar na paleta e entraram como
tokens à parte: `page #F9F8FE` (fundo das páginas internas), `badge #E7FF86`
(selo de desconto) e `collection #D8E3F2` (cartões de coleção da home).

## Dados

O catálogo fica em `src/data/products.ts`. O consumo de API é opcional na
documentação, então os dados são locais e tipados — trocar por uma chamada HTTP
exige mudar apenas esse arquivo.

## Autoria

Ezequiel Santos Coutinho — Geração Tech 4.0, turma online.
