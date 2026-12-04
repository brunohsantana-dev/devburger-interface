import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

import { useCart } from '../../hooks/CartContext'
import { api } from '../../services/api'
import { formatPrice } from '../../utils/formatPrice'
import { Button } from '../Button'
import { Container } from './styles'

export function CartResume() {
  const [finalPrice, setFinalPrice] = useState(0)
  const [deliveryTax] = useState(500)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const navigate = useNavigate()
  const { cartProducts } = useCart()

  useEffect(() => {
    const sumAllItems = cartProducts.reduce((acc, product) => {
      return acc + product.price * product.quantity
    }, 0)

    setFinalPrice(sumAllItems)
  }, [cartProducts])

  const submitOrder = async () => {
    if (isSubmitting || cartProducts.length === 0) {
      return
    }

    const products = cartProducts.map((product) => {
      return {
        id: product.id,
        quantity: product.quantity,
      }
    })

    setIsSubmitting(true)

    try {
      const { data } = await api.post('/create-payment-intent', {
        products,
      })

      if (!data?.clientSecret) {
        throw new Error('ClientSecret não recebido')
      }

      navigate('/checkout', {
        state: data,
      })
    } catch (error) {
      console.error('Falha ao iniciar pagamento:', error)

      toast.error('Erro ao iniciar pagamento. Tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div>
      <Container>
        <div className="container-top">
          <h2 className="title">Resumo do Pedido</h2>

          <p className="items">Itens</p>
          <p className="items-price">{formatPrice(finalPrice)}</p>

          <p className="delivery-tax">Taxa de Entrega</p>
          <p className="delivery-tax-price">{formatPrice(deliveryTax)}</p>
        </div>

        <div className="container-bottom">
          <p>Total</p>
          <p>{formatPrice(finalPrice + deliveryTax)}</p>
        </div>
      </Container>

      <Button
        onClick={submitOrder}
        disabled={isSubmitting || cartProducts.length === 0}
      >
        Finalizar Pedido
      </Button>
    </div>
  )
}
