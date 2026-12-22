import { createContext, useContext, useMemo, useState } from 'react'

/**
 * Shared Cart & Auth Context Contract
 * Owner: Adhithya (branch: feat/cart-and-checkout)
 *
 * NOTE: This is a minimal working stub so Navbar, ProductCard, and pages
 * compile and remain interactive during initial development. Adhithya can
 * replace/enhance this file with full persistence (localStorage), validation,
 * and checkout helpers on `feat/cart-and-checkout`.
 */
const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([])
  const [user, setUser] = useState(null)

  const addToCart = (product, quantity = 1) => {
    if (!product || product.id == null) return
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }
      return [...prev, { ...product, quantity }]
    })
  }

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId))
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    )
  }

  const clearCart = () => setCartItems([])
  const login = (userObj) => setUser(userObj)
  const logout = () => setUser(null)

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  )

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  )

  const value = useMemo(
    () => ({
      cartItems,
      cartCount,
      cartTotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      user,
      login,
      logout,
    }),
    [cartItems, cartCount, cartTotal, user]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return ctx
}
