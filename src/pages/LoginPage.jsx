import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

/**
 * Login Page (Integration Stub)
 * Owner: Adhithya (branch: feat/cart-and-checkout)
 *
 * Includes a minimal mock sign-in action so Karthik's Navbar greeting can be
 * tested live. Adhithya can replace this with full Sign-In / Sign-Up UI.
 */
export default function LoginPage() {
  const navigate = useNavigate()
  const { user, login, logout } = useCart()
  const [name, setName] = useState('Karthik')
  const [email, setEmail] = useState('karthik@example.com')

  const handleSubmit = (e) => {
    e.preventDefault()
    login({
      name: name.trim() || 'Shopper',
      email: email.trim() || 'shopper@example.com',
    })
    navigate('/')
  }

  return (
    <main className="max-w-[420px] mx-auto px-4 py-10 min-h-[60vh]">
      <div className="bg-white border border-gray-300 rounded-lg p-6 shadow-sm">
        <div className="flex items-center justify-between gap-2 mb-4">
          <h1 className="text-2xl font-normal text-[#0F1111]">Sign in</h1>
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#EAEDED] text-[#565959]">
            Adhithya stub
          </span>
        </div>

        {user ? (
          <div className="space-y-4">
            <p className="text-sm text-[#0F1111]">
              Signed in as <strong>{user.name}</strong> ({user.email}).
            </p>
            <button
              type="button"
              onClick={logout}
              className="w-full py-2 rounded-full border border-gray-300 text-sm font-medium hover:bg-gray-50 cursor-pointer"
            >
              Sign out
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="mock-name"
                className="block text-xs font-bold text-[#0F1111] mb-1"
              >
                Your name
              </label>
              <input
                id="mock-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-gray-400 rounded-[3px] px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#007185]"
              />
            </div>
            <div>
              <label
                htmlFor="mock-email"
                className="block text-xs font-bold text-[#0F1111] mb-1"
              >
                Email
              </label>
              <input
                id="mock-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-400 rounded-[3px] px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#007185]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-sm font-semibold text-[#0F1111] cursor-pointer"
            >
              Continue (Mock Sign-In)
            </button>
          </form>
        )}
      </div>
    </main>
  )
}
