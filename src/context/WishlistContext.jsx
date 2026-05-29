import { createContext, useContext, useEffect, useState } from 'react'

const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([])

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('fg_wishlist') || '[]')
      setWishlist(Array.isArray(saved) ? saved : [])
    } catch {
      setWishlist([])
    }
  }, [])

  function persist(list) {
    setWishlist(list)
    localStorage.setItem('fg_wishlist', JSON.stringify(list))
  }

  function isInWishlist(handle) {
    return wishlist.includes(handle)
  }

  function addToWishlist(handle) {
    if (!isInWishlist(handle)) persist([...wishlist, handle])
  }

  function removeFromWishlist(handle) {
    persist(wishlist.filter(h => h !== handle))
  }

  function toggleWishlist(handle) {
    isInWishlist(handle) ? removeFromWishlist(handle) : addToWishlist(handle)
  }

  return (
    <WishlistContext.Provider value={{ wishlist, isInWishlist, addToWishlist, removeFromWishlist, toggleWishlist }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider')
  return ctx
}
