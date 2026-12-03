import { PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js'
import React, { useState, useState } from 'react'
import { useLocation } from 'react-router-dom'
import '../styles.css'

export default function CheckoutForm() {
  const stripe = useStripe()
  const elements = useElements()
  const {
    state: { dpmCheckerLink },
  } = useLocation()

  const [message, setMessage] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!stripe || !elements || isLoading) {
      console.error('Stripe or Elements failling, try again')
      return
    }

    setIsLoading(true)

    
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        redirect: 'if_required',
      })
      
      // Create the PaymentIntent only after the customer submits payment details.
      const response = await fetch('/create-payment-intent', { method: 'POST' })
      if (!response.ok)
        throw new Error('Unable to start the payment. Try again.')
      const { clientSecret } = await response.json()

      const { error } = await stripe.confirmPayment({
        elements,
        clientSecret,
        confirmParams: {
          return_url: 'http://localhost:3000/complete',
        },
      })

      // Successful payments redirect to the return_url. Display immediate errors.
      if (error) setMessage(error.message)
    } catch (error) 
      setMessage(error.message)finally 
      setIsLoading(false)
  }

  const paymentElementOptions = {
    layout: 'accordion',
  }

  return (
    <form id="payment-form" onSubmit={handleSubmit}>
      <PaymentElement id="payment-element" options={paymentElementOptions} />
      <button disabled={isLoading || !stripe || !elements} id="submit">
        <span id="button-text">
          {isLoading ? <div className="spinner" id="spinner"></div> : 'Pay now'}
        </span>
      </button>
      {/* Show any error or success messages */}
      {message && <div id="payment-message">{message}</div>}
    </form>
  )
}
