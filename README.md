# Mini Amazon Frontend Clone

Collaborative GitHub practice project built by **Adhithya** (Repo Lead), **Karthik**, and **Shiva**.

## Unified Tech Stack
- **Framework:** React + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** `react-router-dom`
- **Icons:** `lucide-react`
- **State:** React Context API (`src/context/CartContext.jsx`)
- **Data:** Single shared mock catalog (`src/data/products.js`)

## Team Assignments & Ownership

| Member | Role / Module | Branch | Primary Files |
| --- | --- | --- | --- |
| **Adhithya** | **Repo Lead**, Cart, Auth UI & Checkout | `feat/cart-and-checkout` | GitHub setup & branch protection, `src/context/CartContext.jsx`, `src/pages/CartPage.jsx`, `src/pages/CheckoutPage.jsx`, `src/pages/LoginPage.jsx` |
| **Karthik** | App Shell & Homepage | `feat/home-and-nav` | `src/components/Navbar.jsx`, `src/components/HeroCarousel.jsx`, `src/components/CategoryGrid.jsx`, `src/components/Footer.jsx`, `src/pages/HomePage.jsx`, `src/data/products.js` |
| **Shiva** | Catalog, Search & Product Details | `feat/catalog-and-pdp` | `src/components/ProductCard.jsx`, `src/pages/SearchResultsPage.jsx`, `src/pages/ProductDetailPage.jsx` |

## Getting Started

```bash
npm install
npm run dev
```

> **Windows PowerShell tip:** If `npm.ps1` is blocked by execution policy, use `npm.cmd install` and `npm.cmd run dev`.

## Route & Query Contract (`src/App.jsx`)

| Route | Page | Owner | Params / Query |
| --- | --- | --- | --- |
| `/` | `HomePage` | Karthik | — |
| `/search` | `SearchResultsPage` | Shiva | `?q=<search>&category=<name>&deal=true&prime=true` |
| `/product/:id` | `ProductDetailPage` | Shiva | `:id` matches `product.id` |
| `/cart` | `CartPage` | Adhithya | — |
| `/checkout` | `CheckoutPage` | Adhithya | — |
| `/login` | `LoginPage` | Adhithya | — |

## `CartContext` Contract (`src/context/CartContext.jsx`)

`useCart()` returns:
- `cartItems`: array of `{ ...product, quantity }`
- `cartCount`: total item count (used by `Navbar` cart badge)
- `cartTotal`: numeric subtotal in INR
- `addToCart(product, quantity = 1)`
- `removeFromCart(productId)`
- `updateQuantity(productId, quantity)`
- `clearCart()`
- `user`: `null` or `{ name, email }`
- `login(userObj)` / `logout()`

## GitHub Collaboration Rules
1. **Protect `main`:** Adhithya enables branch protection on `main` requiring **1 approving review** before merging.
2. **Never push directly to `main`:** Always create a feature branch off the latest `main`.
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feat/your-branch-name
   ```
3. **Commit discipline:** Atomic, clear messages (`feat: ...`, `fix: ...`, `chore: ...`).
4. **Peer Review Rotation:**
   - **Karthik** reviews **Shiva's** PRs
   - **Shiva** reviews **Adhithya's** PRs
   - **Adhithya** reviews **Karthik's** PRs
5. **Sync often:** After any PR merges into `main`, run `git pull origin main` inside your feature branch and resolve conflicts locally before merging.
