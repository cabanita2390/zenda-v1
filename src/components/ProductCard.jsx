import { useState } from "react";
import Badge from "./Badge";
import NutritionModal from "./NutritionModal";
import { useCart } from "../context/CartContext";

export default function ProductCard({ p }) {
    const { add } = useCart();
    const [open, setOpen] = useState(false);
    return (
        <li className="group rounded-3xl border border-stone-200 bg-stone-50 hover:bg-white hover:shadow-sm transition overflow-hidden">
            <div className="aspect-[4/3] overflow-hidden">
                <img
                    src={p.image}
                    alt={p.alt}
                    className="h-full w-full object-cover group-hover:scale-[1.02] transition"
                />
            </div>
            <div className="p-4 sm:p-5 space-y-3">
                <h3 className="text-lg font-semibold leading-snug">{p.name}</h3>
                <p className="text-sm text-stone-600">{p.description}</p>
                <div className="flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                        <Badge key={t}>{t}</Badge>
                    ))}
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-zenda-forest font-semibold text-lg">${p.price.toLocaleString()}</span>
                    <div className="flex gap-2">
                        <button
                            onClick={() => add(p)}
                            className="rounded-xl bg-zenda-forest px-3 py-2 text-sm font-semibold text-white shadow-sm hover:shadow-md hover:bg-emerald-800"
                        >
                            Añadir
                        </button>
                        <button
                            onClick={() => setOpen(true)}
                            className="rounded-xl border px-3 py-2 text-sm hover:bg-stone-50"
                        >
                            Nutrición
                        </button>
                    </div>
                </div>
            </div>
            <NutritionModal open={open} onClose={() => setOpen(false)} nutrition={p.nutrition} />
        </li>
    );
}
