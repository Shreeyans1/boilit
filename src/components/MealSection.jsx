import { useState, useMemo } from 'react';
import DailyPreferencesForm from './DailyPreferencesForm';
import MealPlateCard from './MealPlateCard';
import { generateBalancedPlates } from '../services/plateGenerator';

export default function MealSection({
  mealKey,
  mealType,
  title,
  subtitle,
  status,
  unlockRequirement,
  loggedMeal,
  preferences,
  menuData,
  onSavePreferences,
  onConfirmMeal,
  onSkipMeal,
  onUndoMeal,
  isLast = false,
}) {
  const [selectedPlate, setSelectedPlate] = useState(null);
  const [showAllDishes, setShowAllDishes] = useState(false);

  const isLocked = status === 'locked';
  const isCurrent = status === 'current';
  const isCompleted = status === 'completed';
  const isSkipped = status === 'skipped';

  // Find corresponding meal from parsed HFS menu XML
  const currentMealData = useMemo(() => {
    if (!menuData || !menuData.meals) return null;
    return menuData.meals.find((m) => m.name.toLowerCase() === mealType.toLowerCase()) || null;
  }, [menuData, mealType]);

  // Dynamically generate 1 to 3 balanced plates based on XML data & user preferences
  const generatedPlates = useMemo(() => {
    if (!currentMealData) return [];
    return generateBalancedPlates(currentMealData, preferences, menuData?.location || 'Wiley');
  }, [currentMealData, preferences, menuData]);

  const handleConfirm = () => {
    if (!selectedPlate) return;

    onConfirmMeal({
      status: 'consumed',
      mealType,
      mealKey,
      id: selectedPlate.id,
      title: selectedPlate.title,
      diningHall: selectedPlate.location,
      stationName: selectedPlate.stationName,
      foodItems: selectedPlate.items.map((it) => it.name),
      calories: selectedPlate.calories,
      protein: selectedPlate.protein,
      carbs: selectedPlate.carbs,
      fat: selectedPlate.fat,
      warningAllergens: selectedPlate.warningAllergens || [],
      timestamp: new Date().toISOString(),
    });
  };

  const handleSkip = () => {
    onSkipMeal({
      status: 'skipped',
      mealType,
      mealKey,
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      timestamp: new Date().toISOString(),
    });
  };

  return (
    <div id={`section-${mealKey}`} className="relative pl-7 sm:pl-10 pb-10 sm:pb-14">
      {/* Vertical Timeline Spine Line */}
      {!isLast && (
        <div
          aria-hidden="true"
          className={`absolute left-[11px] sm:left-[13px] top-6 bottom-0 w-[1.5px] transition-colors duration-300 ${
            isCompleted || isSkipped ? 'bg-sage' : 'bg-stone-200'
          }`}
        />
      )}

      {/* Step Indicator Node on Timeline */}
      <div
        className={`absolute left-0 top-0.5 w-[23px] h-[23px] sm:w-[27px] sm:h-[27px] rounded-full flex items-center justify-center font-mono text-[11px] sm:text-xs transition-colors ${
          isCompleted
            ? 'bg-sage text-stone-900 border border-sage-border font-bold'
            : isSkipped
            ? 'border border-stone-300 bg-stone-100 text-stone-500'
            : isCurrent
            ? 'border-2 border-plum bg-white text-plum font-bold'
            : 'border border-stone-300 bg-stone-100 text-stone-400'
        }`}
      >
        {isCompleted ? '✓' : isSkipped ? '—' : isLocked ? '·' : ''}
      </div>

      {/* Section Content */}
      <section className="transition-all duration-200">
        {/* Section Heading Row */}
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <div className="flex items-baseline gap-2.5">
            <h3 className="font-serif text-2xl font-normal text-stone-900 tracking-tight">
              {title}
            </h3>

            {isCompleted && (
              <span className="text-[11px] font-mono text-sage-dark bg-sage-tint border border-sage-border/60 px-2 py-0.5 rounded font-medium">
                Logged
              </span>
            )}
            {isSkipped && (
              <span className="text-[11px] font-mono text-stone-500 bg-stone-100 px-2 py-0.5 rounded">
                Skipped
              </span>
            )}
            {isCurrent && (
              <span className="text-[11px] font-mono text-plum bg-plum-tint border border-plum-border px-2 py-0.5 rounded font-medium">
                Current
              </span>
            )}
            {isLocked && (
              <span className="text-[11px] font-mono text-stone-400">
                Locked
              </span>
            )}
          </div>

          <p className="text-xs text-stone-500 hidden sm:block">
            {subtitle}
          </p>
        </div>

        {/* LOCKED STATE */}
        {isLocked && (
          <div className="p-6 rounded-xl border border-dashed border-stone-200 bg-stone-50/50 text-stone-500 text-xs">
            <p className="font-medium text-stone-700">{mealType} is locked</p>
            <p className="text-stone-500 mt-0.5">{unlockRequirement}</p>
          </div>
        )}

        {/* COMPLETED STATE */}
        {isCompleted && loggedMeal && (
          <div className="p-4 sm:p-5 rounded-xl border border-sage-border/60 bg-white shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-xs font-mono text-plum uppercase tracking-wider font-medium">
                    {loggedMeal.diningHall || 'Wiley'} · {mealType}
                  </span>
                  {loggedMeal.warningAllergens && loggedMeal.warningAllergens.length > 0 && (
                    <span className="text-[10px] bg-amber-100 text-amber-900 border border-amber-300 px-1.5 rounded">
                      Contains {loggedMeal.warningAllergens.join(', ')}
                    </span>
                  )}
                </div>

                <h4 className="font-serif text-lg font-medium text-stone-900">
                  {loggedMeal.title}
                </h4>

                {loggedMeal.foodItems && loggedMeal.foodItems.length > 0 && (
                  <p className="text-xs text-stone-600 mt-1">
                    {loggedMeal.foodItems.join(' · ')}
                  </p>
                )}

                <div className="mt-2 text-xs font-mono text-stone-600 tabular-nums space-x-2">
                  <span className="font-semibold text-stone-900">{loggedMeal.calories} kcal</span>
                  {loggedMeal.protein > 0 && (
                    <>
                      <span className="text-stone-300">·</span>
                      <span>{loggedMeal.protein}g protein</span>
                      <span className="text-stone-300">·</span>
                      <span>{loggedMeal.carbs}g carbs</span>
                      <span className="text-stone-300">·</span>
                      <span>{loggedMeal.fat}g fat</span>
                    </>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={onUndoMeal}
                className="self-start sm:self-center text-xs text-stone-600 hover:text-stone-900 underline underline-offset-2 cursor-pointer"
              >
                Edit meal
              </button>
            </div>
          </div>
        )}

        {/* SKIPPED STATE */}
        {isSkipped && (
          <div className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 flex items-center justify-between text-xs">
            <span className="text-stone-600">
              Skipped {mealType.toLowerCase()} today <span className="font-mono text-stone-400">(0 kcal recorded)</span>
            </span>
            <button
              type="button"
              onClick={onUndoMeal}
              className="text-stone-700 hover:text-stone-900 underline underline-offset-2 cursor-pointer"
            >
              Undo
            </button>
          </div>
        )}

        {/* CURRENT / ACTIVE STATE */}
        {isCurrent && (
          <div className="space-y-4">
            {/* Breakfast: Embed preferences */}
            {mealKey === 'breakfast' && (
              <DailyPreferencesForm
                preferences={preferences}
                onSavePreferences={onSavePreferences}
                initialCollapsed={Boolean(preferences?.calorieTarget)}
              />
            )}

            {/* Generated Plates Header */}
            <div className="flex items-baseline justify-between pt-1">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-stone-500 block">
                  Generated Options from {menuData?.location || 'Wiley'} Menu
                </span>
                <p className="text-xs text-stone-500 mt-0.5">
                  Balanced plate recommendations matching your {preferences?.calorieTarget || 2000} kcal target and {preferences?.dietaryPreference || 'general'} diet.
                </p>
              </div>

              {currentMealData && (
                <button
                  type="button"
                  onClick={() => setShowAllDishes(!showAllDishes)}
                  className="text-[11px] font-mono text-stone-500 hover:text-stone-800 underline cursor-pointer"
                >
                  {showAllDishes ? 'Hide station dishes' : 'Browse station dishes'}
                </button>
              )}
            </div>

            {/* Generated Balanced Plates Grid (1 to 3 options) */}
            {generatedPlates.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {generatedPlates.map((plate) => (
                  <MealPlateCard
                    key={plate.id}
                    plate={plate}
                    isSelected={selectedPlate?.id === plate.id}
                    onSelect={(p) => setSelectedPlate(p)}
                  />
                ))}
              </div>
            ) : (
              <div className="p-6 rounded-xl border border-stone-200 bg-white text-center text-xs text-stone-500">
                No items in the menu match your exact combination of restrictions. You can skip {mealType.toLowerCase()} or adjust your filters above.
              </div>
            )}

            {/* Optional Expandable: Browse All Raw Station Dishes */}
            {showAllDishes && currentMealData && (
              <div className="mt-3 p-4 rounded-xl border border-stone-200 bg-stone-50/70 space-y-3 animate-fade-in text-xs">
                <div className="flex items-baseline justify-between border-b border-stone-200 pb-2">
                  <span className="font-semibold text-stone-800">
                    All Dishes at {menuData?.location || 'Wiley'} ({mealType})
                  </span>
                  <span className="text-[11px] font-mono text-stone-400">
                    {currentMealData.hours?.startTime} – {currentMealData.hours?.endTime}
                  </span>
                </div>

                <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                  {currentMealData.stations.map((st, sIdx) => (
                    <div key={sIdx}>
                      <span className="font-mono text-[11px] text-stone-500 uppercase tracking-wider block mb-1">
                        {st.name}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {st.items.map((it) => {
                          const flagged = (it.allergens || []).filter((a) =>
                            (preferences?.allergies || []).map((x) => x.toLowerCase()).includes(a.toLowerCase())
                          );
                          const hasAllergen = flagged.length > 0;

                          return (
                            <div
                              key={it.id}
                              className={`p-2 rounded border bg-white flex items-center justify-between gap-2 ${
                                hasAllergen ? 'border-amber-300 bg-amber-50/30' : 'border-stone-200'
                              }`}
                            >
                              <div className="truncate">
                                <span className="font-medium text-stone-800">{it.name}</span>
                                {hasAllergen && (
                                  <span className="ml-1.5 text-[10px] text-amber-800 font-semibold">
                                    ⚠️ {flagged.join(', ')}
                                  </span>
                                )}
                              </div>
                              <span className="font-mono text-[11px] text-stone-500 shrink-0">
                                {it.calories} kcal
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bottom Actions Bar */}
            <div className="pt-3 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleSkip}
                className="text-xs text-stone-500 hover:text-stone-800 underline underline-offset-2 cursor-pointer"
              >
                Skip {mealType.toLowerCase()} today
              </button>

              <button
                type="button"
                disabled={!selectedPlate}
                onClick={handleConfirm}
                className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors ${
                  selectedPlate
                    ? 'bg-plum hover:bg-plum-hover text-white cursor-pointer'
                    : 'bg-stone-200 text-stone-400 cursor-not-allowed'
                }`}
              >
                {selectedPlate
                  ? `I ate this meal (${selectedPlate.calories} kcal)`
                  : 'Select a plate above to log'}
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
