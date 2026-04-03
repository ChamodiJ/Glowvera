import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import ProductCard from '../components/ProductCard'

export default function Favourites() {
  const { favourites } = useApp()
  const [chip, setChip] = useState('View All')
  const CHIPS = ['View All', 'Body Care', 'Hair Care']

  const filtered = chip === 'View All'
    ? favourites
    : favourites.filter(p => p.category.includes(chip.replace(' Care', '')))

  return (
    <div className="page">
      <div className="top-header">
        <span style={{ fontFamily: 'Playfair Display, serif', fontSize: 22, fontWeight: 700 }}>Favourites</span>
        <span>🔍</span>
      </div>

      <div style={{ paddingTop: 16 }}>
        <div className="chip-row" style={{ marginBottom: 16 }}>
          {CHIPS.map(c => (
            <button key={c} className={`chip ${chip === c ? 'active' : ''}`} onClick={() => setChip(c)}>
              {c}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <span className="emoji">❤️</span>
            <p>No favourites yet.<br />Tap ❤️ on any product!</p>
          </div>
        ) : (
          <div className="product-grid">
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  )
}