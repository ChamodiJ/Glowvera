import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function ProductCard({ product }) {
  const navigate = useNavigate()
  const { addToCart, toggleFav, isFav } = useApp()

  return (
    <div className="product-card" onClick={() => navigate(`/product/${product.id}`)}>
      <div className="product-img">{product.emoji}</div>
      <button
        className="fav-btn"
        onClick={e => { e.stopPropagation(); toggleFav(product) }}
      >
        {isFav(product.id) ? '❤️' : '🤍'}
      </button>
      <div className="product-info">
        <div className="product-name">{product.name}</div>
        <div className="product-rating">
          <span className="star">★</span> {product.rating}
        </div>
        <div className="product-price">Rs.{product.price.toLocaleString()}</div>
        <div className="product-price-small">Starting From</div>
      </div>
      <button
        className="add-btn"
        onClick={e => { e.stopPropagation(); addToCart(product) }}
      >+</button>
    </div>
  )
}