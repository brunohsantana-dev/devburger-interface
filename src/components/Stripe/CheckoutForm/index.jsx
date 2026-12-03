import { PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

import { useCart } from '../../../hooks/CartContext'
import { api } from '../../../services/api'

import './styles.css'

export function CheckoutForm() {
  const stripe = useStripe()
  const elements = useElements()
  const navigate = useNavigate()

  const { cartProducts, clearCart } = useCart()

  const [message, setMessage] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!stripe || !elements || isLoading) {
      return
    }

    setIsLoading(true)
    setMessage(null)

    try {
      // Confirma o PaymentIntent criado no carrinho
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/completo`,
        },
        redirect: 'if_required',
      })

      if (error) {
        setMessage(error.message)
        toast.error(error.message || 'Falha no pagamento.')
        return
      }

      if (paymentIntent?.status === 'succeeded') {
        // Prepara os produtos para registrar o pedido
        const products = cartProducts.map((product) => ({
          id: product.id,
          quantity: product.quantity,
        }))

        if (products.length === 0) {
          setMessage(
            'Pagamento aprovado, mas o carrinho está vazio. Verifique seu pedido.',
          )
          return
        }

        // Registra o pedido na API
        const { status } = await api.post(
          '/orders',
          { products },
          {
            validateStatus: () => true,
          },
        )

        if (status === 201) {
          toast.success('Pedido realizado com sucesso!')

          // Limpa o carrinho somente após registrar o pedido
          clearCart()

          // Mantém o botão bloqueado durante a mensagem
          await new Promise((resolve) => {
            setTimeout(resolve, 2000)
          })

          navigate(
            `/completo?payment_intent_client_secret=${encodeURIComponent(
              paymentIntent.client_secret,
            )}`,
            { replace: true },
          )

          return
        }

        setMessage(
          'Pagamento aprovado, mas não foi possível registrar o pedido. Não pague novamente antes de verificar.',
        )
        return
      }

      if (paymentIntent?.status === 'processing') {
        setMessage('Pagamento em processamento. Aguarde a confirmação.')
        return
      }

      setMessage('Pagamento não confirmado. Verifique o status.')
    } catch (error) {
      console.error('Falha no checkout:', error)

      setMessage(
        'Não foi possível concluir o checkout. Verifique o pagamento antes de tentar novamente.',
      )
    } finally {
      setIsLoading(false)
    }
  }

  const paymentElementOptions = {
    layout: 'tabs',
  }

  return (
    <div className="container">
      <form id="payment-form" onSubmit={handleSubmit}>
        <PaymentElement id="payment-element" options={paymentElementOptions} />

        <button
          type="submit"
          id="submit"
          className="button"
          disabled={isLoading || !stripe || !elements}
        >
          <span id="button-text">
            {isLoading ? (
              <div className="spinner" id="spinner" />
            ) : (
              'Pagar agora'
            )}
          </span>
        </button>

        {message && (
          <div id="payment-message" role="alert">
            {message}
          </div>
        )}
      </form>
    </div>
  )
}
