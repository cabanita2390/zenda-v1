import { SITE } from '../config/site'
export function buildWhatsAppMessage(items, note=''){
  const lines = [
    `Hola, soy cliente de ${SITE.name}. Me gustaría hacer este pedido:`,
    ...items.map(x=>`• ${x.qty} x ${x.name} — $${x.price.toLocaleString()}`),
    `Total estimado: $${items.reduce((s,x)=>s+x.price*x.qty,0).toLocaleString()}`,
    '',
    note?`Nota: ${note}`:'',
  ].filter(Boolean)
  return encodeURIComponent(lines.join('\n'))
}