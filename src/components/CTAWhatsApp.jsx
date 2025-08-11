import { SITE } from '../config/site'
import { useCart } from '../context/CartContext'
import { buildWhatsAppMessage } from '../utils/whatsapp'

export default function CTAWhatsApp(){
  const { items } = useCart()
  const href = `https://wa.me/${SITE.whatsapp}?text=${buildWhatsAppMessage(items)}`
  return (
    <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-2xl bg-zenda-forest px-6 py-3 text-white font-semibold shadow-sm hover:bg-emerald-800">
      Encargar por WhatsApp
    </a>
  )
}