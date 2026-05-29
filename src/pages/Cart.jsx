import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { useCart } from '../context/CartContext'
import { useCurrency } from '../context/CurrencyContext'
import { getCheckoutUrl } from '../lib/shopify'

function TrashIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
  )
}

export default function Cart() {
  const { cart, removeItem, updateQuantity, cartCount, loading } = useCart()
  const { format } = useCurrency()
  const [checkingOut, setCheckingOut] = useState(false)

  async function handleCheckout() {
    if (!cart?.id) return
    setCheckingOut(true)
    try {
      const url = await getCheckoutUrl(cart.id)
      if (url) window.location.href = url
    } finally {
      setCheckingOut(false)
    }
  }

  return (
    <>
      <Helmet>
        <title>{`Cart (${cartCount}) — FlashGrab`}</title>
        <meta name="description" content="Your FlashGrab cart. Free worldwide shipping on every order." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-outfit font-black text-3xl md:text-4xl tracking-tight mb-8"
        >
          Your Cart
          {cartCount > 0 && <span className="text-gray-400 font-light ml-3 text-2xl">({cartCount})</span>}
        </motion.h1>

        {!cart || cart.lines.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="py-24 text-center"
          >
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
              </svg>
            </div>
            <h2 className="font-outfit font-black text-2xl mb-2">Your cart is empty</h2>
            <p className="text-gray-400 font-jakarta text-sm mb-8">Looks like you haven't added anything yet.</p>
            <Link to="/" className="btn-primary inline-block text-[11px] tracking-[0.18em]">START SHOPPING</Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <ul className="divide-y divide-gray-100">
                <AnimatePresence>
                  {cart.lines.map(line => (
                    <motion.li
                      key={line.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, height: 0 }}
                      className="py-6 flex gap-5"
                    >
                      <Link to={`/products/${line.productHandle}`} className="shrink-0">
                        <div className="w-24 h-32 bg-gray-50 overflow-hidden rounded-sm">
                          {line.productImage ? (
                            <img src={line.productImage.url} alt={line.productImage.altText || line.productTitle} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                          ) : (
                            <div className="w-full h-full bg-gray-100" />
                          )}
                        </div>
                      </Link>

                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <Link to={`/products/${line.productHandle}`}>
                              <h3 className="font-outfit font-semibold text-sm leading-snug hover:text-gray-500 transition-colors">{line.productTitle}</h3>
                            </Link>
                            {line.selectedOptions?.filter(o => o.name !== 'Title').map(opt => (
                              <p key={opt.name} className="text-xs text-gray-400 font-jakarta mt-0.5">{opt.name}: {opt.value}</p>
                            ))}
                          </div>
                          <p className="font-outfit font-black text-sm shrink-0">{format(line.price * line.quantity)}</p>
                        </div>

                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center border border-gray-200 rounded-sm">
                            <button
                              onClick={() => updateQuantity(line.id, line.quantity - 1)}
                              disabled={loading}
                              className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-brand-black hover:bg-gray-50 transition-colors disabled:opacity-40"
                            >
                              <span className="text-base leading-none">−</span>
                            </button>
                            <span className="w-9 text-center font-outfit font-semibold text-sm">{line.quantity}</span>
                            <button
                              onClick={() => updateQuantity(line.id, line.quantity + 1)}
                              disabled={loading}
                              className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-brand-black hover:bg-gray-50 transition-colors disabled:opacity-40"
                            >
                              <span className="text-base leading-none">+</span>
                            </button>
                          </div>

                          <div className="flex items-center gap-1 text-xs text-gray-400">
                            <span className="font-jakarta">{format(line.price)} each</span>
                            <span className="mx-2 text-gray-200">|</span>
                            <button
                              onClick={() => removeItem(line.id)}
                              disabled={loading}
                              className="flex items-center gap-1 text-gray-400 hover:text-red-500 transition-colors font-outfit font-semibold disabled:opacity-40"
                            >
                              <TrashIcon /> Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>

            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gray-50 p-6 rounded-sm sticky top-24"
              >
                <h2 className="font-outfit font-black text-lg tracking-tight mb-5">Order Summary</h2>

                <div className="space-y-3 mb-5">
                  <div className="flex justify-between text-sm font-jakarta">
                    <span className="text-gray-500">Subtotal ({cartCount} items)</span>
                    <span className="font-semibold">{format(cart.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-jakarta">
                    <span className="text-gray-500">Shipping</span>
                    <span className="font-outfit font-bold text-green-600 text-xs tracking-wider">FREE</span>
                  </div>
                </div>

                <div className="h-px bg-gray-200 mb-5" />

                <div className="flex justify-between items-center mb-5">
                  <span className="font-outfit font-black text-base">Total</span>
                  <span className="font-outfit font-black text-xl">{format(cart.total)}</span>
                </div>

                <div className="bg-brand-yellow/20 rounded-sm p-3 mb-5 flex items-center gap-2">
                  <svg className="w-4 h-4 text-brand-black shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-xs font-outfit font-bold tracking-wide">FREE WORLDWIDE SHIPPING INCLUDED</span>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={checkingOut}
                  className="btn-primary w-full text-center text-[11px] tracking-[0.18em] mb-3 disabled:opacity-60"
                >
                  {checkingOut ? 'REDIRECTING TO CHECKOUT...' : 'PROCEED TO CHECKOUT'}
                </button>
                <p className="text-center text-[11px] text-gray-400 font-jakarta">
                  Secure payment via Razorpay
                </p>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
