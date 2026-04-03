import React from 'react'
import { useApp } from '../context/AppContext'

export default function Cart() {
  const { cart, removeFromCart, updateQty, showToast } = useApp()

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const delivery = cart.length > 0 ? 150 : 0
  const total = subtotal + delivery

  const handlePayment = () => {
    showToast('Order placed successfully! 🎉')
  }

  return (
    <div className="page">
      <div className="top-header">
        <span style={{ fontFamily: 'Playfair Display, serif', fontSize: 22, fontWeight: 700 }}>Cart</span>
        <span style={{ fontSize: 13, color: 'var(--muted)' }}>{cart.length} items</span>
      </div>

      <div style={{ paddingTop: 16 }}>
        {cart.length === 0 ? (
          <div className="empty-state">
            <span className="emoji">🛒</span>
            <p>Your cart is empty.<br />Start shopping!</p>
          </div>
        ) : (
          <>
            {cart.map(item => (
              <div className="cart-item" key={item.id}>
                <div className="cart-img">{item.emoji}</div>
                <div className="cart-info">
                  <div className="cart-name">{item.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>⭐ {item.rating}</div>
                  <div className="cart-price">Rs.{(item.price * item.qty).toLocaleString()}</div>
                  <div className="qty-row">
                    <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                    <span className="qty-val">{item.qty}</span>
                    <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>🗑 Remove</button>
                  </div>
                </div>
              </div>
            ))}

            <div className="cart-total">
              <div className="total-row"><span>Subtotal</span><span>Rs.{subtotal.toLocaleString()}</span></div>
              <div className="total-row"><span>Delivery</span><span>Rs.{delivery}</span></div>
              <div className="total-row total-final"><span>Total</span><span>Rs.{total.toLocaleString()}</span></div>
            </div>

            <div style={{ padding: '0 20px' }}>
              <button className="btn-primary" onClick={handlePayment}>Payment</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}