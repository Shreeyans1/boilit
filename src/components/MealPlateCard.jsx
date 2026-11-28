
export default function MealPlateCard({
  plate,
  isSelected,
  onSelect,
}) {
  const hasWarning =
    plate.warningAllergens && plate.warningAllergens.length > 0;

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      onClick={() => onSelect(plate)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(plate);
        }
      }}
      className={`group relative text-left font-sans rounded-md border p-4 sm:p-5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#744577] ${
        isSelected
          ? 'border-[#52764b] bg-[#ACCFA3]'
          : hasWarning
          ? 'border-[#c9bf89] bg-[#faf5d9] hover:border-[#a99b55]'
          : 'border-[#b7cdb0] bg-[#e4efdf] hover:bg-[#d5e8ce]'
      }`}
    >
      {/* Dining court and calories */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <p className="text-sm font-medium text-[#40583b]">
            {plate.location}
          </p>

          <p className="text-xs text-stone-600 mt-0.5">
            {plate.stationName}
          </p>
        </div>

        <div className="bg-[#F0E9B6] border border-[#c9bf89] rounded px-3 py-1.5 shrink-0">
          <span className="text-lg font-bold text-[#744577]">
            {plate.calories}
          </span>
          <span className="text-xs text-stone-700 ml-1">
            kcal
          </span>
        </div>
      </div>

      {/* Plate title */}
      <h4 className="text-xl font-bold text-[#29483d] leading-snug">
        {plate.title}
      </h4>

      {/* Food items */}
      <div className="my-4 px-3 py-3 bg-[#f5f8ef] border border-[#b7cdb0] rounded-sm">
        <p className="text-sm font-semibold text-[#40583b] mb-2">
          What's on your plate
        </p>

        <ul className="space-y-2">
          {plate.items.map((item, idx) => {
            const itemFlagged =
              item.flaggedAllergens &&
              item.flaggedAllergens.length > 0;

            return (
              <li
                key={idx}
                className="flex items-start justify-between gap-3 text-sm"
              >
                <div className="flex items-start gap-2 min-w-0">
                  <span className="text-[#52764b]">•</span>

                  <div>
                    <p className="text-stone-800 break-words">
                      {item.name}
                    </p>

                    {itemFlagged && (
                      <p className="text-xs text-amber-900 bg-amber-100 px-1.5 py-0.5 mt-1 rounded-sm">
                        Contains {item.flaggedAllergens.join(', ')}
                      </p>
                    )}
                  </div>
                </div>

                <span className="text-xs text-stone-600 shrink-0 mt-0.5">
                  {item.calories} kcal
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Macronutrients */}
      <div className="flex flex-wrap gap-2 mb-3">
        <span className="bg-[#84C5B1] border border-[#659f8e] text-[#29483d] px-2 py-1 rounded-sm text-xs">
          <strong>{plate.protein}g</strong> protein
        </span>

        <span className="bg-[#F0E9B6] border border-[#c9bf89] text-stone-800 px-2 py-1 rounded-sm text-xs">
          <strong>{plate.carbs}g</strong> carbs
        </span>

        <span className="bg-[#d5e8ce] border border-[#91b587] text-[#40583b] px-2 py-1 rounded-sm text-xs">
          <strong>{plate.fat}g</strong> fat
        </span>
      </div>

      {/* Allergen information */}
      {hasWarning ? (
        <p className="text-xs font-medium text-amber-900 bg-amber-100 border border-amber-300 rounded-sm px-2 py-1.5">
          Warning: Contains {plate.warningAllergens.join(', ')}
        </p>
      ) : (
        <p className="text-xs text-[#40583b]">
          No flagged allergens
        </p>
      )}

      {/* Selection */}
      <div className="mt-4 pt-3 border-t border-[#91b587] flex justify-end">
        <span
          className={`text-sm font-medium px-4 py-2 rounded-md border transition-colors ${
            isSelected
              ? 'bg-[#744577] border-[#744577] text-white'
              : 'border-[#744577] text-[#744577] group-hover:bg-[#744577] group-hover:text-white'
          }`}
        >
          {isSelected ? '✓ Selected' : 'Select plate'}
        </span>
      </div>
    </div>
  );
}
