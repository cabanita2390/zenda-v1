// src/pages/Home.jsx
import Header from "../components/Header";
import Footer from "../components/Footer";
import CTAWhatsApp from "../components/CTAWhatsApp";
import { Helmet } from "react-helmet-async";
import { products } from "../data/products";
import HeroSlideshow from '../components/HeroSlideshow' // <— nuevo

export default function Home() {
    // tomamos 3 tortas como destacados
    const destacados = products.filter((p) => p.category === "tortas").slice(0, 3);

    return (
        <div className="min-h-screen bg-zenda-beige text-stone-800">
            <Helmet>
                <title>Zenda — Postres saludables, sabor real</title>
                <meta
                    name="description"
                    content="Pastelería saludable en Sogamoso: cheesecakes y postres artesanales con ingredientes reales."
                />
            </Helmet>

            <Header />

            <HeroSlideshow/>

            <main>
                {/* HERO (tu sección original) */}
                <section className="bg-gradient-to-b from-zenda-mint/25 to-white">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 py-12 sm:py-16">
                            <div>
                                <h1 className="text-4xl sm:text-5xl font-semibold leading-tight text-stone-900">
                                    Saludable y <span className="text-zenda-forest">delicioso</span>
                                </h1>
                                <p className="mt-4 text-lg text-stone-600 max-w-prose">
                                    Postres artesanales con ingredientes reales: sin azúcar refinada y opciones sin
                                    gluten, veganas y keto.
                                </p>
                                <div className="mt-8 flex items-center gap-3">
                                    <a
                                        href="/productos"
                                        className="inline-flex items-center rounded-2xl bg-zenda-forest px-6 py-3 text-white font-semibold shadow-sm hover:bg-emerald-800"
                                    >
                                        Ver catálogo
                                    </a>
                                    <CTAWhatsApp />
                                </div>
                                <p className="mt-3 text-xs text-stone-600">
                                    Sogamoso, Boyacá · Envíos locales y recogida en tienda.
                                </p>
                            </div>

                            <div className="relative">
                                <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl border border-zenda-mint/40 shadow-sm bg-white">
                                    {/* usa tus imágenes del folder /public */}
                                    <img
                                        src="/zenda-hero.jpg"
                                        alt="Cheesecakes saludables de Zenda"
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* AVISO (línea informativa) */}
                <section className="border-b bg-white/80">
                    <div className="mx-auto max-w-7xl px-4 py-3 text-[13px] text-neutral-700">
                        Aviso: Los domicilios se coordinan por WhatsApp. Envíos de lunes a sábado. El precio no incluye
                        el envío. Cobertura en Sogamoso y zonas aledañas.
                    </div>
                </section>

                {/* DESTACADOS (rejilla de 3) */}
                <section className="mx-auto max-w-7xl px-4 py-10">
                    <h2 className="mb-6 text-center text-sm tracking-[0.2em] text-neutral-500">ESPECIALES PARA TI</h2>
                    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {destacados.map((p) => (
                            <li key={p.id} className="overflow-hidden rounded-3xl border border-stone-200 bg-white">
                                <div className="relative aspect-[4/3] overflow-hidden">
                                    <img
                                        src={p.image || "/zenda-cheesecake.jpg"}
                                        alt={p.alt || p.name}
                                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                                    />
                                </div>
                                <div className="p-4">
                                    <div className="flex items-baseline justify-between gap-2">
                                        <h3 className="text-base font-semibold text-neutral-900">{p.name}</h3>
                                        <span className="text-sm text-neutral-700">
                                            ${p.price.toLocaleString("es-CO")}
                                        </span>
                                    </div>
                                    <p className="mt-1 line-clamp-2 text-sm text-neutral-600">{p.description}</p>
                                    <div className="mt-3 flex gap-2">
                                        <a
                                            href="/productos"
                                            className="h-9 rounded-xl border px-3 text-sm inline-grid place-items-center"
                                        >
                                            Ver
                                        </a>
                                        <a
                                            className="h-9 rounded-xl bg-zenda-mint px-3 text-sm font-semibold text-neutral-900 inline-grid place-items-center hover:bg-emerald-100"
                                            href={
                                                "https://wa.me/573195811958?text=" +
                                                encodeURIComponent(`Hola Zenda, quiero pedir: ${p.name}`)
                                            }
                                            target="_blank"
                                            rel="noreferrer"
                                            title="Comprar por WhatsApp"
                                        >
                                            Comprar
                                        </a>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* BANNER ancho con CTA (uchuva) */}
                <section className="mx-auto max-w-[1600px] px-4 pb-10">
                    <div className="relative aspect-[16/6] w-full overflow-hidden rounded-xl border">
                        <img
                            src="/zenda-uchuva.jpg"
                            alt="Cheesecake de uchuva Zenda"
                            className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/35 to-black/5" />
                        <div className="absolute left-6 top-6 sm:left-10 sm:top-10">
                            <p className="text-xs uppercase tracking-[0.2em] text-white/90">CLÁSICO ZENDA</p>
                            <h3 className="mt-1 text-2xl font-bold text-white sm:text-3xl">Cheesecake de Uchuva</h3>
                            <a
                                className="mt-4 inline-flex rounded-xl bg-white/90 px-4 py-2 font-medium text-neutral-900 hover:bg-white"
                                href={
                                    "https://wa.me/573195811958?text=" +
                                    encodeURIComponent("Hola Zenda 👋, quiero el Cheesecake de Uchuva.")
                                }
                                target="_blank"
                                rel="noreferrer"
                            >
                                Comprar
                            </a>
                        </div>
                    </div>
                </section>

                {/* Dos mosaicos 50/50 con overlays */}
                <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 pb-12 md:grid-cols-2">
                    <FeatureTile
                        title="Cheesecake de Frutos Rojos"
                        cta="Lo quiero"
                        href={
                            "https://wa.me/573195811958?text=" +
                            encodeURIComponent("Hola Zenda 👋, quiero el Cheesecake de Frutos Rojos.")
                        }
                        img="/zenda-cheesecake.jpg"
                    />
                    <FeatureTile
                        title="Cheesecake de Manzana"
                        cta="Comprar"
                        href={
                            "https://wa.me/573195811958?text=" +
                            encodeURIComponent("Hola Zenda 👋, quiero el Cheesecake de Manzana.")
                        }
                        img="/zenda-manzana.jpg"
                    />
                </section>

                {/* Nuestra filosofía */}
                <section className="mx-auto max-w-5xl px-4 py-10 text-center">
                    <h2 className="text-sm tracking-[0.2em] text-neutral-500">NUESTRA FILOSOFÍA</h2>
                    <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-neutral-700">
                        Amamos lo que hacemos. Elegimos ingredientes reales, recetas balanceadas y técnicas cuidadosas.
                        Creemos que el postre también puede nutrir: por eso creamos opciones sin azúcar refinada, sin
                        gluten, keto o veganas, manteniendo el sabor que te encanta.
                    </p>
                    <div className="mt-6 inline-flex rounded-full bg-white px-4 py-2 text-xs text-neutral-600">
                        Hecho con honestidad y pasión en Sogamoso
                    </div>
                </section>

                {/* Compra por categoría */}
                <section className="mx-auto max-w-7xl px-4 pb-14">
                    <h2 className="mb-6 text-center text-sm tracking-[0.2em] text-neutral-500">COMPRA POR CATEGORÍA</h2>
                    <div className="grid gap-6 md:grid-cols-2">
                        <CategoryTile
                            title="Panadería y galletería"
                            href="/productos?cat=galletas"
                            img="/zenda-kiwi.jpg"
                        />
                        <CategoryTile title="Tortas y postres" href="/productos" img="/zenda-hero.jpg" />
                    </div>
                </section>

                {/* Síguenos */}
                <section className="border-y bg-white/70">
                    <div className="mx-auto max-w-7xl px-4 py-10 text-center">
                        <p className="text-sm text-neutral-700">
                            Síguenos en{" "}
                            <a
                                href="https://www.instagram.com/zenda_postres_saludables/"
                                className="font-semibold underline"
                                target="_blank"
                                rel="noreferrer"
                            >
                                @zenda_postres_saludables
                            </a>
                        </p>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

/* ---- componentes auxiliares locales ---- */

function FeatureTile({ title, cta, href, img }) {
    return (
        <div className="group relative aspect-[4/3] overflow-hidden rounded-xl border bg-white">
            <img
                src={img || "/zenda-cheesecake.jpg"}
                alt={title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/5 to-transparent" />
            <div className="absolute left-5 bottom-5">
                <h3 className="text-xl font-semibold text-white drop-shadow">{title}</h3>
                <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex rounded-xl bg-white/90 px-4 py-2 text-sm font-medium text-neutral-900 hover:bg-white"
                >
                    {cta}
                </a>
            </div>
        </div>
    );
}

function CategoryTile({ title, href, img }) {
    return (
        <a href={href} className="group relative block aspect-[4/3] overflow-hidden rounded-xl border bg-white">
            <img
                src={img || "/zenda-hero.jpg"}
                alt={title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
            <span className="absolute left-5 bottom-5 rounded bg-white/90 px-3 py-1 text-sm font-medium text-neutral-900">
                {title}
            </span>
        </a>
    );
}
