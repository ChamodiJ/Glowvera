import React, { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import Home from './pages/Home'
import Favourites from './pages/Favourites'
import Cart from './pages/Cart'
import Profile from './pages/Profile'
import Categories from './pages/Categories'
import ProductDetail from './pages/ProductDetail'
import Navbar from './components/Navbar'
import { AppContext } from './context/AppContext'

export default function App() {
  const [cart, setCart] = useState([])
  const [favourites, setFavourites] = useState([])
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [toast, setToast] = useState(null)

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 2500)
  }

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id)
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...product, qty: 1 }]
    })
    showToast(`${product.name} added to cart!`)
  }

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(i => i.id !== id))
  }

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(i => i.id === id
      ? { ...i, qty: Math.max(1, i.qty + delta) }
      : i
    ))
  }

  const toggleFav = (product) => {
    setFavourites(prev => {
      const exists = prev.find(i => i.id === product.id)
      if (exists) {
        showToast('Removed from favourites')
        return prev.filter(i => i.id !== product.id)
      }
      showToast('Added to favourites!')
      return [...prev, product]
    })
  }

  const isFav = (id) => favourites.some(i => i.id === id)

  return (
    <AppContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, favourites, toggleFav, isFav, isLoggedIn, setIsLoggedIn, showToast }}>
      <BrowserRouter>
        {toast && <div className="toast">{toast}</div>}
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/home" element={<><Home /><Navbar /></>} />
          <Route path="/categories" element={<><Categories /><Navbar /></>} />
          <Route path="/favourites" element={<><Favourites /><Navbar /></>} />
          <Route path="/cart" element={<><Cart /><Navbar /></>} />
          <Route path="/profile" element={<><Profile /><Navbar /></>} />
          <Route path="/product/:id" element={<><ProductDetail /><Navbar /></>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AppContext.Provider>
  )
}