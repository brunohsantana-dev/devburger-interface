import { Elements } from '@stripe/react-stripe-js'
import { useLocation } from 'react-router-dom'

import { CheckoutForm } from '../../components'
import stripePromise from '../../config/stripeConfig'

export function Checkout() {
  const location = useLocation()
  const clientSecret = location.state?.clientSecret

  if (!clientSecret) {
    return (
      <p>
        Não foi possível iniciar o pagamento. Volte ao carrinho e tente
        novamente.
      </p>
    )
  }

  return (
    <Elements stripe={stripePromise} options={{ clientSecret }}>
      <CheckoutForm />
    </Elements>
  )
}
