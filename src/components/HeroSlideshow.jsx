import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const SLIDES = [
  {
    id: "franja-general",
    img: "/zenda-hero.jpg", // puedes cambiar por una imagen más ancha si quieres
    alt: "Cheesecakes Zenda en mesa",
    ctaHref: "/productos",
    ctaLabel: "Compra ahora",
    align: "bottom", // "center" | "bottom"
  },
  {
    id: "limon-amapola",
    img: "/zenda-uchuva.jpg",
    alt: "Cheesecake de uchuva",
    ctaHref: "/productos",
    ctaLabel: "Pídelo a domicilio",
    align: "bottom",
  },
  {
    id: "dama-blanca",
    img: "/zenda-manzana.jpg",
    alt: "Cheesecake de manzana",
    ctaHref: "/productos",
    ctaLabel: "Ver catálogo",
    align: "center",
  },
];

export default function HeroSlideshow() {
  const [idx, setIdx] = useState(0);
  const timerRef = useRef(null);
  const isHovering = useRef(false);

  useEffect(() => {
    const start = () => {
      timerRef.current = setInterval(() => {
        if (!isHovering.current) {
          setIdx((i) => (i + 1) % SLIDES.length);
        }
      }, 6000);
    };
    start();
    return () => clearInterval(timerRef.current);
  }, []);

  const go = (n) => setIdx(((n % SLIDES.length) + SLIDES.length) % SLIDES.length);

  return (
    <section
      className="relative isolate border-b"
      onMouseEnter={() => (isHovering.current = true)}
      onMouseLeave={() => (isHovering.current = false)}
    >
      {/* alto responsivo tipo referencia */}
      <div className="relative mx-auto max-w-[1600px] overflow-hidden">
        <div className="relative h-[58vh] min-h-[420px] max-h-[680px]">
          {SLIDES.map((s, i) => (
            <Slide key={s.id} slide={s} active={i === idx} />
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

      {/* franja informativa (opcional) */}
      <div className="border-t bg-white/80">
        <div className="mx-auto max-w-7xl px-4 py-3 text-[13px] text-stone-700">
          Aviso: Domicilios por WhatsApp. Envíos de lunes a sábado. El precio no incluye envío. Cobertura en Sogamoso y alrededores.
        </div>
      </div>
    </section>
  );
}

function Slide({ slide, active }) {
  return (
    <div
      className={`absolute inset-0 transition-opacity duration-700 ${active ? "opacity-100" : "opacity-0"}`}
      role="group"
      aria-hidden={!active}
    >
      {/* Imagen */}
      <img
        src={slide.img}
        alt={slide.alt}
        className="h-full w-full object-cover"
        fetchpriority={active ? "high" : "auto"}
      />

      {/* Gradiente y CTA tipo portal */}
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
