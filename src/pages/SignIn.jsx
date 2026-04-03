import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function SignIn() {
  const navigate = useNavigate()
  const { setIsLoggedIn } = useApp()
  const [form, setForm] = useState({ email: '', password: '' })

  const handleSubmit = () => {
    setIsLoggedIn(true)
    navigate('/home')
  }

  return (
    <div className="auth-page">
      <div className="auth-hero">🧴</div>
      <div className="auth-form">
        <div className="auth-title">Sign in</div>
        <div className="form-group">
          <label className="form-label">Enter Email :</label>
          <input
            className="form-input"
            placeholder="user@textmail.com"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Enter Password :</label>
          <input
            className="form-input"
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
          />
          <div className="forgot">Forgot password?</div>
        </div>
        <button className="btn-primary" onClick={handleSubmit}>Sign In</button>
        <div className="or-divider">or sign in with</div>
        <div className="social-row">
          <button className="social-btn">🍎</button>
          <button className="social-btn">G</button>
          <button className="social-btn">f</button>
        </div>
        <div className="auth-switch">
          Don't have an account? <a onClick={() => navigate('/signup')}>Sign up</a>
        </div>
      </div>
    </div>
  )
}