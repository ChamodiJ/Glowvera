import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const menuItems = [
  { icon: '📦', label: 'My Orders' },
  { icon: '📍', label: 'Delivery Address' },
  { icon: '💳', label: 'Payment Methods' },
  { icon: '🔔', label: 'Notifications' },
  { icon: '🔒', label: 'Privacy & Security' },
  { icon: '❓', label: 'Help & Support' },
  { icon: '⚙️', label: 'Settings' },
]

export default function Profile() {
  const navigate = useNavigate()
  const { setIsLoggedIn } = useApp()

  const handleLogout = () => {
    setIsLoggedIn(false)
    navigate('/')
  }

  return (
    <div className="page" style={{ paddingBottom: 80 }}>
      <div className="profile-hero">
        <div className="avatar">👤</div>
        <div className="profile-name">User Name</div>
        <div className="profile-email">user@textmail.com</div>
      </div>

      <div className="profile-menu">
        {menuItems.map(item => (
          <div className="menu-item" key={item.label}>
            <div className="menu-icon">{item.icon}</div>
            <span className="menu-label">{item.label}</span>
            <span className="menu-arrow">›</span>
          </div>
        ))}
        <div className="menu-item" onClick={handleLogout} style={{ marginTop: 8 }}>
          <div className="menu-icon">🚪</div>
          <span className="menu-label" style={{ color: '#e74c3c' }}>Log Out</span>
          <span className="menu-arrow">›</span>
        </div>
      </div>
    </div>
  )
}