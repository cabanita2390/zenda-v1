import Header from '../components/Header'
import Footer from '../components/Footer'
import { testimonials } from '../data/testimonials'
import { Helmet } from 'react-helmet-async'

export default function TestimonialsPage(){
  return (
    <div className="min-h-screen bg-zenda-beige text-stone-800">
      <Helmet><title>Testimonios — Zenda</title></Helmet>
      <Header/>
      <main className="py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-semibold">Lo que dicen nuestros clientes</h1>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {testimonials.map(t=> (
              <figure key={t.id} className="rounded-3xl border border-stone-200 bg-stone-50 p-6">
                <blockquote className="text-stone-700">“{t.quote}”</blockquote>
                <figcaption className="mt-4 font-semibold">{t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </main>
      <Footer/>
    </div>
  )
}