export default function MealPlateCard({
  plate,
  isSelected,
  onSelect,
}) {
  const hasWarning = plate.warningAllergens && plate.warningAllergens.length > 0;

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(plate)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(plate);
        }
      }}
      className={`group relative text-left rounded-xl border p-4 sm:p-5 transition-all cursor-pointer bg-white ${
        isSelected
          ? 'border-plum bg-plum-tint/50 shadow-xs'
          : hasWarning
          ? 'border-amber-200/80 bg-amber-50/20 hover:border-amber-300'
          : 'border-stone-200 hover:border-stone-300'
      }`}
    >
      {/* Top row: Dining Court, Station & Calorie Count */}
      <div className="flex items-baseline justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-mono uppercase tracking-wider text-stone-500">
            {plate.location}
          </span>
          <span className="text-stone-300 text-xs">·</span>
          <span className="text-xs text-stone-500">
            {plate.stationName}
          </span>
        </div>

        <span className="text-sm font-mono font-semibold text-stone-900 tabular-nums">
          {plate.calories} <span className="text-xs font-normal text-stone-500">kcal</span>
        </span>
      </div>

      {/* Plate Title */}
      <h4 className="font-serif text-lg font-medium text-stone-900 tracking-tight leading-snug">
        {plate.title}
      </h4>

      {/* Included Dishes from XML */}
      <div className="my-3 py-2 px-3 rounded-lg bg-stone-50/80 border border-stone-150">
        <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block mb-1">
          Items from Wiley Menu
        </span>
        <ul className="text-xs text-stone-700 space-y-1">
          {plate.items.map((item, idx) => {
            const itemFlagged = item.flaggedAllergens && item.flaggedAllergens.length > 0;
            return (
              <li key={idx} className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-stone-300 text-[10px] shrink-0">—</span>
                  <span className="truncate">{item.name}</span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0 font-mono text-[11px] text-stone-500">
                  {itemFlagged && (
                    <span className="text-[10px] font-sans px-1 rounded bg-amber-100 text-amber-900 border border-amber-300 font-semibold">
                      Contains {item.flaggedAllergens.join(', ')}
                    </span>
                  )}
                  <span>{item.calories} kcal</span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Color-Coded Macronutrients & Safety Badges */}
      <div className="pt-2 border-t border-stone-150 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 font-mono text-[11px] tabular-nums">
          <span className="bg-mint-tint text-mint-dark border border-mint-border/50 px-1.5 py-0.5 rounded">
            {plate.protein}g P
          </span>
          <span className="bg-cream/40 text-stone-800 border border-cream-border/60 px-1.5 py-0.5 rounded">
            {plate.carbs}g C
          </span>
          <span className="bg-sage-tint text-sage-dark border border-sage-border/50 px-1.5 py-0.5 rounded">
            {plate.fat}g F
          </span>
        </div>

        {/* Warning Flags per Answer A3 */}
        {hasWarning ? (
          <span className="text-[10px] bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded font-medium">
            Warning: Contains {plate.warningAllergens.join(', ')}
          </span>
        ) : (
          <span className="text-[10px] bg-sage-tint text-sage-dark border border-sage-border/50 px-2 py-0.5 rounded">
            Allergen-safe
          </span>
        )}
      </div>

      {/* Selection state footer */}
      <div className="mt-3 pt-2 flex items-center justify-end">
        <span
          className={`text-xs font-medium px-3 py-1 rounded transition-colors ${
            isSelected
              ? 'bg-plum text-white font-medium'
              : 'text-stone-600 group-hover:text-stone-900'
          }`}
        >
          {isSelected ? 'Selected' : 'Select this plate'}
        </span>
      </div>
    </div>
  );
}
