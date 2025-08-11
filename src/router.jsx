import { createBrowserRouter } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import About from './pages/About'
import Ingredients from './pages/Ingredients'
import Testimonials from './pages/Testimonials'
import Contact from './pages/Contact'
import LegalPrivacy from './pages/LegalPrivacy'
import LegalTerms from './pages/LegalTerms'
import LegalShipping from './pages/LegalShipping'

export const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/productos', element: <Products /> },
  { path: '/sobre-zenda', element: <About /> },
  { path: '/ingredientes', element: <Ingredients /> },
  { path: '/testimonios', element: <Testimonials /> },
  { path: '/contacto', element: <Contact /> },
  { path: '/legal/privacidad', element: <LegalPrivacy /> },
  { path: '/legal/terminos', element: <LegalTerms /> },
  { path: '/legal/envios', element: <LegalShipping /> },
])