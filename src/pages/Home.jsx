import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'

const CHIPS = ['View All', 'Body Care', 'Hair Care']

export default function Home() {
  const navigate = useNavigate()
  const [chip, setChip] = useState('View All')
  const [search, setSearch] = useState('')

  const filtered = products.filter(p => {
    const matchChip = chip === 'View All' || p.category.includes(chip.replace(' Care', ''))
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    return matchChip && matchSearch
  }).slice(0, 6)

  return (
    <div className="page">
      <div className="top-header">
        <div>
          <div className="logo">Glow<span>vera</span></div>
          <div style={{ fontSize: 12, color: 'var(--muted)' }}>Skin Care</div>
        </div>
        <div style={{ fontSize: 30 }}>👤</div>
      </div>

      <div className="search-bar">
        <span>🔍</span>
        <input
          placeholder="Search ..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="chip-row">
        {CHIPS.map(c => (
          <button key={c} className={`chip ${chip === c ? 'active' : ''}`} onClick={() => setChip(c)}>
            {c}
          </button>
        ))}
      </div>

      <div className="promo-banner">
        <div className="promo-label">Today Deal</div>
        <div className="promo-off">50% Off</div>
        <div className="promo-sub">Best Product<br />On All Order</div>
      </div>

      <div className="section-title">Best Seller</div>
      <div className="product-grid">
        {filtered.map(p => <ProductCard key={p.id} product={p} />)}
      </div>

      <div
        style={{ textAlign: 'center', padding: '20px', color: 'var(--terracotta)', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}
        onClick={() => navigate('/categories')}
      >
        View All Categories →
      </div>
    </div>
  )
}