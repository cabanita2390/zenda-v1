import Header from '../components/Header'
import Footer from '../components/Footer'
import { Helmet } from 'react-helmet-async'

export default function Ingredients(){
  return (
    <div className="min-h-screen bg-zenda-beige text-stone-800">
      <Helmet><title>Ingredientes reales — Zenda</title></Helmet>
      <Header/>
      <main className="py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
          <h1 className="text-3xl font-semibold">Cómo lo hacemos</h1>
          <ul className="list-disc pl-6 space-y-3 text-stone-700">
            <li>Endulzamos con alternativas naturales y reducimos el azúcar refinada.</li>
            <li>Usamos harinas integrales y bases de avena cuando es posible.</li>
            <li>Preferimos ingredientes locales y de origen responsable.</li>
            <li>Sin conservantes innecesarios; producción en pequeños lotes.</li>
          </ul>
        </div>
      </main>
      <Footer/>
    </div>
  )
}