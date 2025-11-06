import React, { useState } from 'react'
import type { Product } from '../App'

export default function CartDrawer({ items, updateQty, clearCart, coupon }: any) {
  const [open, setOpen] = useState(false)
  const cartItems = items.cartItems || []

  const subtotal = cartItems.reduce((s:any, it:any) => s + it.product.price * it.qty, 0)
  const discount = coupon === 'BIGGORDO10' ? subtotal * 0.10 : 0
  const total = subtotal - discount

  return (
    <>
      <button className="floating-cart" onClick={() => setOpen(o => !o)}>🛒 <span className="badge">{cartItems.reduce((s:any,i:any)=>s+i.qty,0)}</span></button>
      <aside className={`cart-drawer ${open ? 'open' : ''}`}>
        <div className="cart-header">
          <h4>Carrinho</h4>
          <button onClick={() => clearCart()} className="small-btn">Limpar</button>
        </div>
        <div className="cart-list">
          {cartItems.length === 0 && <div className="empty">Carrinho vazio</div>}
          {cartItems.map((it:any) => (
            <div key={it.product.id} className="cart-item">
              <div className="meta">
                <div className="name">{it.product.name}</div>
                <div className="price">R$ {it.product.price.toFixed(2)}</div>
              </div>
              <div className="qty">
                <button onClick={() => updateQty(it.product.id, -1)} className="qbtn">-</button>
                <div className="count">{it.qty}</div>
                <button onClick={() => updateQty(it.product.id, 1)} className="qbtn">+</button>
              </div>
            </div>
          ))}
        </div>
        <div className="cart-footer">
          <div className="row"><span>Subtotal</span><strong>R$ {subtotal.toFixed(2)}</strong></div>
          <div className="row"><span>Desconto</span><strong>R$ {discount.toFixed(2)}</strong></div>
          <div className="row total"><span>Total</span><strong>R$ {total.toFixed(2)}</strong></div>
          <div className="actions">
            <a className="whatsapp-checkout" href="#" onClick={(e)=>{e.preventDefault(); 
              const phone = '+5511951149310';
              const msg = encodeURIComponent('Pedido BigGordo:\n' + cartItems.map((it:any)=>`- ${it.product.name} x${it.qty}`).join('\n') + `\nTotal: R$ ${total.toFixed(2)}`);
              window.open(`https://wa.me/${phone.replace('+','')}?text=${msg}`, '_blank');
            }}>Finalizar no WhatsApp</a>
          </div>
        </div>
      </aside>
    </>
  )
}
