import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import {
  addToCart as apiAddToCart,
  createCart,
  getCart,
  removeFromCart as apiRemoveFromCart,
  updateCartLine as apiUpdateCartLine,
} from '../lib/shopify'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [cart, setCart] = useState(null)
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [addingId, setAddingId] = useState(null)
  const initRef = useRef(false)

  useEffect(() => {
    if (initRef.current) return
    initRef.current = true

    const cartId = localStorage.getItem('fg_cart_id')
    if (cartId) {
      getCart(cartId)
        .then(c => { if (c) setCart(c) })
        .catch(() => localStorage.removeItem('fg_cart_id'))
    }
  }, [])

  async function ensureCart() {
    const cartId = localStorage.getItem('fg_cart_id')
    if (cartId) {
      if (cart) return cart
      const existing = await getCart(cartId)
      if (existing) { setCart(existing); return existing }
    }
    const fresh = await createCart()
    setCart(fresh)
    return fresh
  }

  const addItem = useCallback(async (variantId, quantity = 1) => {
    setAddingId(variantId)
    try {
      const currentCart = await ensureCart()
      const updated = await apiAddToCart(currentCart.id, variantId, quantity)
      setCart(updated)
      setIsOpen(true)
    } finally {
      setAddingId(null)
    }
  }, [cart])

  const removeItem = useCallback(async (lineId) => {
    if (!cart) return
    setLoading(true)
    try {
      const updated = await apiRemoveFromCart(cart.id, lineId)
      setCart(updated)
    } finally {
      setLoading(false)
    }
  }, [cart])

  const updateQuantity = useCallback(async (lineId, quantity) => {
    if (!cart) return
    if (quantity < 1) return removeItem(lineId)
    setLoading(true)
    try {
      const updated = await apiUpdateCartLine(cart.id, lineId, quantity)
      setCart(updated)
    } finally {
      setLoading(false)
    }
  }, [cart, removeItem])

  const cartCount = cart?.lines?.reduce((sum, l) => sum + l.quantity, 0) || 0
  const cartSubtotal = cart?.subtotal || 0

  return (
    <CartContext.Provider value={{
      cart,
      isOpen,
      loading,
      addingId,
      cartCount,
      cartSubtotal,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      toggleCart: () => setIsOpen(p => !p),
      addItem,
      removeItem,
      updateQuantity,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
