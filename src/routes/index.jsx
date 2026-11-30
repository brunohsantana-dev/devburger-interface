import { createBrowserRouter } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { Cart } from '../pages/Cart'
import { Home } from '../pages/Home'
import { Login } from '../pages/Login'
import { Menu } from '../pages/Menu'
import { Register } from '../pages/Register'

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
])
