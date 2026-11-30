import { CartProvider } from './CartContext'
import { UserProvider } from './UserContext'

export default function AppProvider({ children }) {
  return (
    <UserProvider>
      <CartProvider>{children}</CartProvider>
    </UserProvider>
  )
}
