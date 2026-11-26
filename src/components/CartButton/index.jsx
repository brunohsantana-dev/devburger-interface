import Cart from '../../assets/login-page/Vector.svg'
import { ContainerButton } from './styles'

export function CartButton({ ...props }) {
  return (
    <ContainerButton {...props}>
      <img src={Cart} alt="cart-button" />
    </ContainerButton>
  )
}
