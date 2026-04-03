import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { products } from '../data/products'
import { useApp } from '../context/AppContext'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart, toggleFav, isFav } = useApp()

  const product = products.find(p => p.id === Number(id))
  if (!product) return <div style={{ padding: 40, textAlign: 'center' }}>Product not found</div>

  return (
    <div className="page" style={{ paddingBottom: 140 }}>
      <div className="detail-hero">
        <button className="back-btn" onClick={() => navigate(-1)}>←</button>
        {product.emoji}
        <button
          style={{
            position: 'absolute', top: 16, right: 16,
            background: 'rgba(255,255,255,0.85)', borderRadius: '50%',
            width: 38, height: 38, display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: 20, cursor: 'pointer', border: 'none',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}
          onClick={() => toggleFav(product)}
        >
          {isFav(product.id) ? '❤️' : '🤍'}
        </button>
      </div>

      <div className="detail-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div className="detail-title">{product.name}</div>
          <div style={{
            background: 'var(--blush)', borderRadius: 50, padding: '6px 12px',
            fontSize: 13, color: 'var(--terracotta)', fontWeight: 600
          }}>
            ⭐ {product.rating}
          </div>
        </div>

        <div className="detail-price">Rs.{product.price.toLocaleString()}</div>

        <div style={{
          display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap'
        }}>
          {['50ml', '100ml', '200ml'].map(size => (
            <button key={size} style={{
              background: 'var(--blush)', borderRadius: 50,
              padding: '6px 16px', fontSize: 13, color: 'var(--muted)',
              fontWeight: 500, cursor: 'pointer', border: 'none'
            }}>{size}</button>
          ))}
        </div>

        <div style={{ marginTop: 20 }}>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 16, fontWeight: 600, marginBottom: 8 }}>
            Description
          </div>
          <div className="detail-desc">{product.desc}</div>
        </div>

        <div style={{ marginTop: 20 }}>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 16, fontWeight: 600, marginBottom: 12 }}>
            You might also like
          </div>
          <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 4 }}>
            {products.filter(p => p.id !== product.id).slice(0, 4).map(p => (
              <div
                key={p.id}
                onClick={() => navigate(`/product/${p.id}`)}
                style={{
                  background: 'var(--white)', borderRadius: 12,
                  boxShadow: '0 2px 12px rgba(44,26,14,0.08)',
                  padding: 12, minWidth: 100, cursor: 'pointer', textAlign: 'center', flexShrink: 0
                }}
              >
                <div style={{ fontSize: 30 }}>{p.emoji}</div>
                <div style={{ fontSize: 11, fontWeight: 600, marginTop: 6 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: 'var(--terracotta)', fontWeight: 700 }}>Rs.{p.price}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ position: 'fixed', bottom: 80, left: 20, right: 20 }}>
        <button
          className="btn-primary"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
          onClick={() => addToCart(product)}
        >
          🛒 Add To Cart
        </button>
      </div>
    </div>
  )
}