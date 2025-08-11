export default function NutritionModal({ open, onClose, nutrition }){
  if(!open) return null
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={onClose}>
      <div className="w-full max-w-md rounded-3xl bg-white p-6" onClick={(e)=>e.stopPropagation()}>
        <h3 className="text-lg font-semibold">Información nutricional</h3>
        <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
          {Object.entries(nutrition).map(([k,v])=> (
            <li key={k} className="flex justify-between border-b py-2"><span className="capitalize">{k}</span><span>{v}</span></li>
          ))}
        </ul>
        <button onClick={onClose} className="mt-6 w-full rounded-xl border border-stone-300 py-2 font-medium">Cerrar</button>
      </div>
    </div>
  )
}