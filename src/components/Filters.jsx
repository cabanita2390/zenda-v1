const ALL = ['keto','vegano','sin gluten','sin azúcar']
export default function Filters({ active, onToggle }){
  return (
    <div className="flex flex-wrap gap-2">
      {ALL.map(tag=>{
        const on = active.includes(tag)
        return (
          <button
            key={tag}
            onClick={()=>onToggle(tag)}
            className={`rounded-full px-3 py-1 text-sm border transition ${
              on
                ? 'bg-zenda-mint/70 border-zenda-forest text-zenda-forest shadow-sm'
                : 'bg-white border-stone-300 text-stone-700 hover:border-stone-400'
            }`}
          >
            {tag}
          </button>
        )
      })}
    </div>
  )
}
