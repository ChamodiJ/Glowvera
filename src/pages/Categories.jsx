import React, { useState } from 'react'
import { products, categories } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Categories() {
  const [active, setActive] = useState('View All')

  const CHIPS = ['View All', 'Body Care', 'Hair Care', 'Face Care', 'Sun Care']

  const filtered = active === 'View All'
    ? products
    : products.filter(p => p.category === active)

  return (
    <div className="page">
      <div className="top-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 20 }}>←</span>
          <span style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, fontWeight: 700 }}>Explore Categories</span>
        </div>
        <span>🔍</span>
      </div>

      <div style={{ paddingTop: 16 }}>
        <div className="chip-row" style={{ marginBottom: 16 }}>
          {CHIPS.map(c => (
            <button key={c} className={`chip ${active === c ? 'active' : ''}`} onClick={() => setActive(c)}>
              {c}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </div>
  )
}