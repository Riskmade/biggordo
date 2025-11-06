import React from 'react'
import type { Product } from '../App'

const PRODUCTS: Product[] = [
  { id: 'p1', name: 'Big Gordo Burger', price: 27.90 },
  { id: 'p2', name: 'Smash Duplo', price: 24.90 },
  { id: 'p3', name: 'Combo Big Gordo', price: 39.90 },
  { id: 'p4', name: 'Mini Combo Bart', price: 19.90 },
  { id: 'p5', name: 'Açaí 500ml', price: 18.90 },
  { id: 'p6', name: 'Coca-Cola 350ml', price: 6.00 }
];

export default function Menu({ onAdd }: { onAdd: (p: Product) => void }) {
  return (
    <section id="menu" className="menu-section">
      <h2 className="section-title">Cardápio</h2>
      <div className="categories">
        <div className="category">
          <h3>Lanches Artesanais</h3>
          <div className="cards">
            {PRODUCTS.slice(0,2).map(p => (
              <div key={p.id} className="product-card">
                <div className="img-placeholder" />
                <div className="prod-meta">
                  <div className="prod-name">{p.name}</div>
                  <div className="prod-price">R$ {p.price.toFixed(2)}</div>
                  <button className="add-to-cart" onClick={() => onAdd(p)}>Adicionar ao Carrinho</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="category">
          <h3>Combos</h3>
          <div className="cards">
            {PRODUCTS.slice(2,4).map(p => (
              <div key={p.id} className="product-card">
                <div className="img-placeholder" />
                <div className="prod-meta">
                  <div className="prod-name">{p.name}</div>
                  <div className="prod-price">R$ {p.price.toFixed(2)}</div>
                  <button className="add-to-cart" onClick={() => onAdd(p)}>Adicionar ao Carrinho</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="category">
          <h3>Combos Kids</h3>
          <div className="cards">
            {PRODUCTS.slice(3,4).map(p => (
              <div key={p.id} className="product-card">
                <div className="img-placeholder" />
                <div className="prod-meta">
                  <div className="prod-name">{p.name}</div>
                  <div className="prod-price">R$ {p.price.toFixed(2)}</div>
                  <button className="add-to-cart" onClick={() => onAdd(p)}>Adicionar ao Carrinho</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="category">
          <h3>Açaís</h3>
          <div className="cards">
            {PRODUCTS.slice(4,5).map(p => (
              <div key={p.id} className="product-card">
                <div className="img-placeholder" />
                <div className="prod-meta">
                  <div className="prod-name">{p.name}</div>
                  <div className="prod-price">R$ {p.price.toFixed(2)}</div>
                  <button className="add-to-cart" onClick={() => onAdd(p)}>Adicionar ao Carrinho</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="category">
          <h3>Bebidas</h3>
          <div className="cards">
            {PRODUCTS.slice(5,6).map(p => (
              <div key={p.id} className="product-card">
                <div className="img-placeholder" />
                <div className="prod-meta">
                  <div className="prod-name">{p.name}</div>
                  <div className="prod-price">R$ {p.price.toFixed(2)}</div>
                  <button className="add-to-cart" onClick={() => onAdd(p)}>Adicionar ao Carrinho</button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
