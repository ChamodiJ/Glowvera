import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function SignUp() {
  const navigate = useNavigate()
  const { setIsLoggedIn } = useApp()
  const [form, setForm] = useState({ name: '', email: '', password: '' })

  const handleSubmit = () => {
    setIsLoggedIn(true)
    navigate('/home')
  }

  return (
    <div className="auth-page">
      <div className="auth-hero">✨</div>
      <div className="auth-form">
        <div className="auth-title">Sign up</div>
        <div className="form-group">
          <label className="form-label">Enter Name :</label>
          <input
            className="form-input"
            placeholder="XXXXXXXXX"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
        </div>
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
        </div>
        <button className="btn-primary" onClick={handleSubmit}>Sign Up</button>
        <div className="or-divider">or sign up with</div>
        <div className="social-row">
          <button className="social-btn">🍎</button>
          <button className="social-btn">G</button>
          <button className="social-btn">f</button>
        </div>
        <div className="auth-switch">
          Already have an account? <a onClick={() => navigate('/signin')}>Sign in</a>
        </div>
      </div>
    </div>
  )
}