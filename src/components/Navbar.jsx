import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const { cart, favourites } = useApp()
  const path = location.pathname

  const items = [
    { label: 'Home', icon: '🏠', path: '/home' },
    { label: 'Favourites', icon: '❤️', path: '/favourites', count: favourites.length },
    { label: 'Cart', icon: '🛒', path: '/cart', count: cart.reduce((s, i) => s + i.qty, 0) },
    { label: 'Profile', icon: '👤', path: '/profile' },
  ]

  return (
    <nav className="navbar">
      {items.map(item => (
        <button
          key={item.path}
          className={`nav-item ${path === item.path ? 'active' : ''}`}
          onClick={() => navigate(item.path)}
        >
          <span className="nav-badge">
            <span className="nav-icon">{item.icon}</span>
            {item.count > 0 && <span className="badge">{item.count}</span>}
          </span>
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  )
}