import Header from '../components/Header'
import Footer from '../components/Footer'
import { Helmet } from 'react-helmet-async'
import { SITE } from '../config/site'

export default function Contact(){
  return (
    <div className="min-h-screen bg-zenda-beige text-stone-800">
      <Helmet><title>Contacto — Zenda</title></Helmet>
      <Header/>
      <main className="py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
          <h1 className="text-3xl font-semibold">Contacto</h1>
          <p>Estamos en {SITE.city}. {SITE.shipping}</p>
          <p>Horario: {SITE.businessHours}</p>
          <p>WhatsApp: {SITE.phones.join(' / ')}</p>
          <a className="inline-flex items-center rounded-2xl bg-zenda-forest px-6 py-3 text-white font-semibold" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer">Escríbenos por WhatsApp</a>
        </div>
      </main>
      <Footer/>
    </div>
  )
}