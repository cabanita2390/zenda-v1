import { createContext, useContext, useMemo, useState } from 'react'

const CartCtx = createContext()
export function CartProvider({ children }){
  const [items, setItems] = useState([]) // [{id, name, price, qty}]
  const add = (p)=> setItems(prev=>{
    const i = prev.find(x=>x.id===p.id)
    return i ? prev.map(x=>x.id===p.id?{...x, qty:x.qty+1}:x) : [...prev,{...p, qty:1}]
  })
  const remove = (id)=> setItems(prev=> prev.filter(x=>x.id!==id))
  const clear = ()=> setItems([])
  const total = useMemo(()=> items.reduce((s,x)=> s + x.price*x.qty, 0),[items])
  return <CartCtx.Provider value={{items, add, remove, clear, total}}>{children}</CartCtx.Provider>
}
export const useCart = ()=> useContext(CartCtx)