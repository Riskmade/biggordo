import React from 'react'

export default function WhatsAppButton({ items, coupon, phone, clearCart }: any) {
  const total = (items.cartItems || []).reduce((s:any, it:any)=>s + it.product.price*it.qty, 0)
  const discount = coupon === 'BIGGORDO10' ? total * 0.10 : 0
  const final = total - discount
  const phoneNumber = '+5511951149310' // fixed to provided number

  const onClick = () => {
    const text = encodeURIComponent('Pedido BigGordo:\n' + (items.cartItems || []).map((it:any)=>`- ${it.product.name} x${it.qty}`).join('\n') + `\nTotal: R$ ${final.toFixed(2)}`)
    window.open(`https://wa.me/${phoneNumber.replace('+','') }?text=${text}`, '_blank')
    if (clearCart) clearCart()
  }

  return (
    <button className="whatsapp-float" onClick={onClick} aria-label="Pedir pelo WhatsApp">
      💬
    </button>
  )
}
