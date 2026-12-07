import { Route, Routes } from 'react-router-dom'

import { AdminLayout } from '../layouts/AdminLayout'
import { UserLayout } from '../layouts/UserLayout'
import {
  Cart,
  Checkout,
  CompletedPayment,
  Home,
  Login,
  Menu,
  Register,
} from '../pages'
import { EditProduct } from '../pages/Admin/EditProduct'
import { NewProduct } from '../pages/Admin/NewProduct'
import { Orders } from '../pages/Admin/Orders'
import { Products } from '../pages/Admin/Products'

export function Router() {
  return (
    <Routes>
      {/* Rotas do cliente */}
      <Route path="/" element={<UserLayout />}>
        <Route index element={<Home />} />
        <Route path="cardapio" element={<Menu />} />
        <Route path="carrinho" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="completo" element={<CompletedPayment />} />
      </Route>

      {/* Rotas administrativas */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="pedidos" element={<Orders />} />
        <Route path="novo-produto" element={<NewProduct />} />
        <Route path="editar-produto" element={<EditProduct />} />
        <Route path="produtos" element={<Products />} />
      </Route>

      {/* Rotas de autenticação */}
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Register />} />
    </Routes>
  )
}
