import { loadStripe } from '@stripe/stripe-js'

const stripePromise = loadStripe(
  'pk_test_51UhwU5Rt8wEjaP74QCKZgTmMmS5782A2jDAOF1U3CQ4pSVpNpAyb6FtJWYilbsOahlZRzGabekzzqnjvqY2726Nr00kdB7xuAF',
)

export default stripePromise
