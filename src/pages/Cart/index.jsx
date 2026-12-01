import Logo from '../../assets/login-page/logo.png'
import { CartItems, CartResume } from '../../components'
import { Banner, Container, Content, Title } from './styles'

export function Cart() {
  return (
    <Container>
      <Banner>
        <img src={Logo} alt="logo" />
      </Banner>
      <Title>Checkout - Pedido</Title>
      <Content>
        <CartItems />
        <CartResume />
      </Content>
    </Container>
  )
}
