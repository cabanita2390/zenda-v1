// src/components/HeroSlideshow.jsx
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

// Usa las imágenes que subiste en /public/banner
const SLIDES = [
  {
    id: "frutos-rojos-1",
    img: "/banner/banner1-frutos-rojos.png",
    alt: "Cheesecake de frutos rojos Zenda",
    ctaHref: "/productos",
    ctaLabel: "Compra ahora",
    align: "bottom",
  },
  {
    id: "uchuva",
    img: "/banner/banner2-uchuva.png",
    alt: "Cheesecake de uchuva Zenda",
    ctaHref: "/productos",
    ctaLabel: "Ver catálogo",
    align: "center",
  },
  {
    id: "galletas-1",
    img: "/banner/banner1-galletas.png",
    alt: "Galletas saludables Zenda",
    ctaHref: "/productos?cat=galletas",
    ctaLabel: "Ver galletas",
    align: "bottom",
  },
  {
    id: "kiwi-1",
    img: "/banner/banner1-kiwi.png",
    alt: "Cheesecake de kiwi Zenda",
    ctaHref: "/productos",
    ctaLabel: "Pedir por WhatsApp",
    align: "bottom",
  },
  {
    id: "frutos-rojos-2",
    img: "/banner/banner2-frutos-rojos.png",
    alt: "Cheesecake de frutos rojos Zenda (variante)",
    ctaHref: "/productos",
    ctaLabel: "Comprar",
    align: "center",
  },
  {
    id: "galletas-2",
    img: "/banner/banner2-galletas.png",
    alt: "Galletas saludables Zenda (variante)",
    ctaHref: "/productos?cat=galletas",
    ctaLabel: "Quiero probar",
    align: "bottom",
  },
  {
    id: "kiwi-2",
    img: "/banner/banner2-kiwi.png",
    alt: "Cheesecake de kiwi Zenda (variante)",
    ctaHref: "/productos",
    ctaLabel: "Comprar ahora",
    align: "bottom",
  },
  {
    id: "brownies",
    img: "/banner/banner1-brownies.png",
    alt: "Brownies saludables Zenda",
    ctaHref: "/productos",
    ctaLabel: "Ver brownies",
    align: "center",
  },
];

export default function HeroSlideshow() {
  const [idx, setIdx] = useState(0);
  const timerRef = useRef(null);
  const isHovering = useRef(false);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      if (!isHovering.current) setIdx((i) => (i + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timerRef.current);
  }, []);

  const go = (n) =>
    setIdx(((n % SLIDES.length) + SLIDES.length) % SLIDES.length);

  return (
    <section
      className="relative isolate border-b"
      onMouseEnter={() => (isHovering.current = true)}
      onMouseLeave={() => (isHovering.current = false)}
    >
      <div className="relative mx-auto max-w-[1600px] overflow-hidden">
        {/* alto similar a la referencia */}
        <div className="relative h-[58vh] min-h-[420px] max-h-[680px]">
          {SLIDES.map((s, i) => (
            <Slide key={s.id} slide={s} active={i === idx} isFirst={i === 0} />
          ))}

          {/* Flechas */}
          <button
            aria-label="Anterior"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 px-3 py-2 shadow hover:bg-white"
            onClick={() => go(idx - 1)}
          >
            ‹
          </button>
          <button
            aria-label="Siguiente"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 px-3 py-2 shadow hover:bg-white"
            onClick={() => go(idx + 1)}
          >
            ›
          </button>

          {/* Dots */}
          <div className="pointer-events-auto absolute inset-x-0 bottom-4 flex justify-center gap-2">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                aria-label={`Ir a slide ${i + 1}`}
                className={`h-2 w-2 rounded-full transition ${
                  i === idx ? "bg-white" : "bg-white/60 hover:bg-white/80"
                }`}
                onClick={() => go(i)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* franja informativa */}
      <div className="border-t bg-white/80">
        <div className="mx-auto max-w-7xl px-4 py-3 text-[13px] text-stone-700">
          Aviso: Domicilios por WhatsApp. Envíos de lunes a sábado. El precio no incluye envío. Cobertura en Sogamoso y alrededores.
        </div>
      </div>
    </section>
  );
}

function Slide({ slide, active, isFirst }) {
  return (
    <div
      className={`absolute inset-0 transition-opacity duration-700 ${
        active ? "opacity-100" : "opacity-0"
      }`}
      role="group"
      aria-hidden={!active}
    >
      {/* Imagen */}
      <img
        src={slide.img}
        alt={slide.alt}
        className="h-full w-full object-cover"
        // Prioriza la primera para LCP
        fetchpriority={isFirst ? "high" : "auto"}
        loading={isFirst ? "eager" : "lazy"}
        decoding="async"
        sizes="100vw"
      />

      {/* Gradiente y CTA */}
      <div
        className={`absolute inset-0 ${
          slide.align === "bottom"
            ? "bg-gradient-to-t from-black/45 via-black/10 to-transparent"
            : "bg-gradient-to-r from-black/35 via-black/10 to-transparent"
        }`}
      />
      <div
        className={`absolute inset-0 grid ${
          slide.align === "bottom" ? "items-end" : "place-items-center"
        }`}
      >
        <div className="mx-auto w-full max-w-7xl px-4 pb-8">
          <div className="flex justify-center">
            <Link
              to={slide.ctaHref}
              className="rounded bg-white/90 px-5 py-2 text-sm font-semibold text-stone-900 shadow hover:bg-white"
            >
              {slide.ctaLabel}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
