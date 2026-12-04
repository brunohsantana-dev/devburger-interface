import { createBrowserRouter } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import {
  Cart,
  Checkout,
  CompletedPayment,
  Home,
  Login,
  Menu,
  Register,
} from '../pages'

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/cadastro',
    element: <Register />,
  },
  {
    path: '/',
    element: (
      <>
        <Header />
        <Home />
        <Footer />
      </>
    ),
  },
  {
    path: '/cardapio',
    element: <Menu />,
  },
  {
    path: '/carrinho',
    element: <Cart />,
  },

  {
    path: '/checkout',
    element: <Checkout />,
  },

  {
    path: '/completo',
    element: <CompletedPayment />,
  },
])
