import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import { StoreProvider } from './context/StoreContext'
import AccountPage from './pages/AccountPage'
import CartPage from './pages/CartPage'
import CategoriesPage from './pages/CategoriesPage'
import CheckoutPage from './pages/CheckoutPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import OrdersPage from './pages/OrdersPage'
import PaymentMethodsPage from './pages/PaymentMethodsPage'
import ProductListingPage from './pages/ProductListingPage'
import ProductViewPage from './pages/ProductViewPage'
import SignUpFormPage from './pages/SignUpFormPage'
import SignUpPage from './pages/SignUpPage'
import SuccessPage from './pages/SuccessPage'

/** Rotas da aplicação. */
export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/produtos" element={<ProductListingPage />} />
          {/* A documentação cita /products em alguns pontos; o apelido responde
              na mesma página para não perder a query string da busca. */}
          <Route path="/products" element={<ProductListingPage />} />
          <Route path="/product/:id" element={<ProductViewPage />} />
          <Route path="/categorias" element={<CategoriesPage />} />

          <Route path="/entrar" element={<LoginPage />} />
          <Route path="/cadastro" element={<SignUpPage />} />
          <Route path="/criar-conta" element={<SignUpFormPage />} />

          <Route path="/carrinho" element={<CartPage />} />
          <Route path="/finalizar-compra" element={<CheckoutPage />} />
          <Route path="/compra-realizada/:id" element={<SuccessPage />} />

          <Route path="/meus-pedidos" element={<OrdersPage />} />
          <Route path="/minhas-informacoes" element={<AccountPage />} />
          <Route path="/metodos-de-pagamento" element={<PaymentMethodsPage />} />

          {/* Qualquer rota desconhecida cai na home. */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  )
}
