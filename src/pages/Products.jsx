import Header from '../components/Header'
import Footer from '../components/Footer'
import CTAWhatsApp from '../components/CTAWhatsApp'
import ProductCard from '../components/ProductCard'
import Filters from '../components/Filters'
import { products as DATA } from '../data/products'
import { Helmet } from 'react-helmet-async'
import { useState, useMemo } from 'react'

export default function Products(){
  const [tags, setTags] = useState([])
  const toggle = (t)=> setTags(prev=> prev.includes(t) ? prev.filter(x=>x!==t) : [...prev,t])
  const list = useMemo(()=> tags.length? DATA.filter(p=> tags.every(t=>p.tags.includes(t))) : DATA,[tags])

  return (
    <div className="min-h-screen bg-zenda-beige text-stone-800">
      <Helmet>
        <title>Productos — Zenda</title>
        <meta name="description" content="Catálogo de postres saludables: cheesecakes, tortas y más. Opciones sin azúcar, sin gluten, veganas y keto."/>
      </Helmet>
      <Header/>
      <main className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-semibold">Catálogo</h1>
            <CTAWhatsApp/>
          </div>
          <div className="mt-6">
            <Filters active={tags} onToggle={toggle}/>
          </div>
          <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {list.map(p=> <ProductCard key={p.id} p={p}/>) }
          </ul>
        </div>
      </main>
      <Footer/>
    </div>
  )
}