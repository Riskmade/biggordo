import React, { useState } from 'react'

export default function CouponSection({ applyCoupon }: any) {
  const [code, setCode] = useState('')
  const [msg, setMsg] = useState<string | null>(null)

  const onApply = () => {
    const ok = applyCoupon(code)
    setMsg(ok ? 'Desconto aplicado' : 'Cupom inválido')
    setTimeout(()=>setMsg(null),1600)
  }

  return (
    <section className="coupon-section">
      <div className="coupon-inner">
        <input placeholder="Código promocional" value={code} onChange={e=>setCode(e.target.value)} />
        <button onClick={onApply}>Aplicar</button>
        {msg && <div className="cupom-msg">{msg}</div>}
      </div>
    </section>
  )
}
