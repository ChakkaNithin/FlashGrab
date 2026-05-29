import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useCurrency } from '../context/CurrencyContext'
import { getCheckoutUrl } from '../lib/shopify'
import { useState } from 'react'

function XIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
  )
}

export default function CartSidebar() {
  const { cart, isOpen, closeCart, removeItem, updateQuantity, cartCount, loading } = useCart()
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
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={closeCart}
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            className="fixed right-0 top-0 h-full w-full max-w-[420px] bg-white z-50 flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <div>
                <h2 className="font-outfit font-black text-lg tracking-tight">Your Cart</h2>
                <p className="text-xs text-gray-400 font-jakarta mt-0.5">
                  {cartCount === 0 ? 'Empty' : `${cartCount} item${cartCount !== 1 ? 's' : ''}`}
                </p>
              </div>
              <button onClick={closeCart} className="p-2 hover:bg-gray-100 rounded-full transition-colors" aria-label="Close cart">
                <XIcon />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar px-6 py-4">
              {!cart || cart.lines.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center h-full text-center gap-5"
                >
                  <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
                    <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-outfit font-bold text-base mb-1">Your cart is empty</p>
                    <p className="text-sm text-gray-400 font-jakarta">Add items to get started</p>
                  </div>
                  <button onClick={closeCart} className="btn-primary text-[11px] px-6 py-3">
                    CONTINUE SHOPPING
                  </button>
                </motion.div>
              ) : (
                <ul className="space-y-5">
                  <AnimatePresence>
                    {cart.lines.map((line) => (
                      <motion.li
                        key={line.id}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex gap-4"
                      >
                        <Link to={`/products/${line.productHandle}`} onClick={closeCart} className="shrink-0">
                          <div className="w-20 h-24 bg-gray-50 overflow-hidden rounded-sm">
                            {line.productImage ? (
                              <img src={line.productImage.url} alt={line.productImage.altText || line.productTitle} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full bg-gray-100" />
                            )}
                          </div>
                        </Link>

                        <div className="flex-1 min-w-0">
                          <Link to={`/products/${line.productHandle}`} onClick={closeCart}>
                            <h4 className="font-outfit font-semibold text-sm leading-snug hover:text-gray-500 transition-colors line-clamp-2">{line.productTitle}</h4>
                          </Link>
                          {line.selectedOptions?.filter(o => o.name !== 'Title').map(opt => (
                            <p key={opt.name} className="text-xs text-gray-400 font-jakarta mt-0.5">{opt.name}: {opt.value}</p>
                          ))}
                          <p className="font-outfit font-bold text-sm mt-1">{format(line.price)}</p>

                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center border border-gray-200 rounded-sm">
                              <button
                                onClick={() => updateQuantity(line.id, line.quantity - 1)}
                                disabled={loading}
                                className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-brand-black hover:bg-gray-50 transition-colors disabled:opacity-40"
                                aria-label="Decrease quantity"
                              >
                                <span className="text-base leading-none">−</span>
                              </button>
                              <span className="w-8 text-center font-outfit font-semibold text-sm">{line.quantity}</span>
                              <button
                                onClick={() => updateQuantity(line.id, line.quantity + 1)}
                                disabled={loading}
                                className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-brand-black hover:bg-gray-50 transition-colors disabled:opacity-40"
                                aria-label="Increase quantity"
                              >
                                <span className="text-base leading-none">+</span>
                              </button>
                            </div>

                            <button
                              onClick={() => removeItem(line.id)}
                              disabled={loading}
                              className="p-2 text-gray-400 hover:text-red-500 transition-colors disabled:opacity-40"
                              aria-label="Remove item"
                            >
                              <TrashIcon />
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {cart && cart.lines.length > 0 && (
              <div className="px-6 py-5 border-t border-gray-100 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-jakarta text-sm text-gray-500">Subtotal</span>
                  <span className="font-outfit font-black text-lg">{format(cart.subtotal)}</span>
                </div>
                <div className="flex items-center gap-2 bg-brand-yellow/20 rounded-sm px-3 py-2">
                  <svg className="w-4 h-4 text-brand-black shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-xs font-outfit font-bold tracking-wide">FREE SHIPPING ON THIS ORDER</span>
                </div>
                <button
                  onClick={handleCheckout}
                  disabled={checkingOut}
                  className="btn-primary w-full text-center text-[11px] tracking-[0.18em] disabled:opacity-60"
                >
                  {checkingOut ? 'REDIRECTING...' : 'CHECKOUT'}
                </button>
                <Link
                  to="/cart"
                  onClick={closeCart}
                  className="block text-center text-xs font-outfit text-gray-400 hover:text-brand-black transition-colors underline-offset-2 hover:underline"
                >
                  View full cart
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
