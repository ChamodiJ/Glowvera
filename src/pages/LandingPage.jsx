import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="landing">
      <div className="landing-emoji">🌿</div>
      <div className="landing-logo">Glowvera</div>
      <div className="landing-tagline">Skin Care Product Online Ordering App</div>
      <button className="btn-get-start" onClick={() => navigate('/home')}>
        Get Started ▶
      </button>
      <div style={{ marginTop: 20, display: 'flex', gap: 14, flexDirection: 'column', alignItems: 'center' }}>
        <button className="btn-outline" onClick={() => navigate('/signin')}>Sign In</button>
        <button className="btn-outline" onClick={() => navigate('/signup')} style={{ marginTop: 0 }}>Create Account</button>
      </div>
      <p style={{ marginTop: 40, fontSize: 12, color: 'var(--muted)' }}>glowveraskincareproducts@gmail.com</p>
    </div>
  )
}