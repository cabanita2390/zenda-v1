import { Link } from "react-router-dom";
import { SITE } from "../config/site";

export default function Footer() {
    return (
        <footer className="border-t border-stone-200 bg-stone-50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="md:col-span-2">
                    <img src="/logo-zenda-green.png" alt="Zenda" className="h-7 w-auto" />

                    <p className="mt-3 text-sm text-stone-600 max-w-prose">
                        © {new Date().getFullYear()} Zenda — {SITE.slogan}. {SITE.city}
                    </p>
                </div>
                <div>
                    <h3 className="font-semibold">Enlaces</h3>
                    <ul className="mt-3 space-y-2 text-sm">
                        <li>
                            <Link to="/productos" className="hover:text-zenda-forest">
                                Productos
                            </Link>
                        </li>
                        <li>
                            <Link to="/ingredientes" className="hover:text-zenda-forest">
                                Ingredientes
                            </Link>
                        </li>
                        <li>
                            <Link to="/legal/privacidad" className="hover:text-zenda-forest">
                                Privacidad
                            </Link>
                        </li>
                        <li>
                            <Link to="/legal/terminos" className="hover:text-zenda-forest">
                                Términos
                            </Link>
                        </li>
                        <li>
                            <Link to="/legal/envios" className="hover:text-zenda-forest">
                                Envíos y devoluciones
                            </Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-semibold">Contacto</h3>
                    <ul className="mt-3 space-y-2 text-sm">
                        <li>WhatsApp: {SITE.phones.join(" / ")}</li>
                        <li>Horario: {SITE.businessHours}</li>
                        <li>Sogamoso y alrededores</li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}
