import Header from '../components/Header'
import Footer from '../components/Footer'
import { Helmet } from 'react-helmet-async'

export default function About(){
  return (
    <div className="min-h-screen bg-zenda-beige text-stone-800">
      <Helmet><title>Sobre Zenda</title></Helmet>
      <Header/>
      <main className="py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl font-semibold">Nuestra historia</h1>
            <p className="mt-4 text-stone-700">Zenda nace en Sogamoso con una idea simple: el postre puede nutrir. Empezamos en una cocina familiar, experimentando con harinas integrales, endulzantes naturales y técnicas artesanales. Hoy seguimos horneando en pequeños lotes para cuidar el sabor y la calidad.</p>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-zenda-mint/40 bg-white">
            <img src="/zenda-equipo.jpg" alt="Equipo Zenda" className="h-full w-full object-cover"/>
          </div>
        </div>
      </main>
      <Footer/>
    </div>
  )
}