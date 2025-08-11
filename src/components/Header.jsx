import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

const linkClass = ({ isActive }) =>
    "transition-colors hover:text-zenda-forest " + (isActive ? "text-zenda-forest font-semibold" : "text-stone-700");

export default function Header() {
    const { items } = useCart();
    const count = items.reduce((s, x) => s + x.qty, 0);

    return (
        <header className="sticky top-0 z-50 backdrop-blur bg-white/80 border-b border-stone-200">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <Link to="/" className="flex items-center gap-3">
                        <img src="/logo-zenda-green.png" alt="Zenda" className="h-8 w-auto" />
                    </Link>

                    <nav className="hidden md:flex items-center gap-8 text-sm">
                        <NavLink to="/" className={linkClass}>
                            Inicio
                        </NavLink>
                        <NavLink to="/productos" className={linkClass}>
                            Productos
                        </NavLink>
                        <NavLink to="/sobre-zenda" className={linkClass}>
                            Sobre Zenda
                        </NavLink>
                        <NavLink to="/ingredientes" className={linkClass}>
                            Ingredientes
                        </NavLink>
                        <NavLink to="/testimonios" className={linkClass}>
                            Testimonios
                        </NavLink>
                        <NavLink to="/contacto" className={linkClass}>
                            Contacto
                        </NavLink>
                    </nav>

                    <Link
                        to="/productos"
                        title="Ver pedido"
                        className="relative inline-flex items-center rounded-xl border border-stone-200 bg-white px-3 py-2 shadow-sm hover:shadow-md"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="h-5 w-5 text-stone-700"
                        >
                            <path d="M2.25 3a.75.75 0 0 0 0 1.5h1.313l2.4 10.8A2.25 2.25 0 0 0 8.16 17h8.28a2.25 2.25 0 0 0 2.197-1.7l1.64-6.56A.75.75 0 0 0 19.553 8H6.63l-.6-2.7A1.5 1.5 0 0 0 4.56 4.5H2.25zM9 20.25a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm9 0a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z" />
                        </svg>
                        {count > 0 && (
                            <span className="absolute -top-2 -right-2 min-w-5 h-5 rounded-full bg-zenda-forest text-white text-xs grid place-items-center px-1">
                                {count}
                            </span>
                        )}
                    </Link>
                </div>
            </div>
        </header>
    );
}
