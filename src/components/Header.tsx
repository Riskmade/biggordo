import React from 'react'

export default function Header({ cartCount }: { cartCount: number }) {
  return (
    <header className="header">
      <div className="logo">BigGordo</div>
      <nav className="nav">
        <a href="#menu">Cardápio</a>
        <a href="#location">Localização</a>
        <a href="#contact">Contato</a>
      </nav>
      <div className="cart-indicator">
        <button aria-label="Abrir carrinho" className="cart-btn">
          <span>🛒</span>
          <span className="badge">{cartCount}</span>
        </button>
      </div>
    </header>
  )
}
