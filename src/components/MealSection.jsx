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
    <div id={`section-${mealKey}`} className="font-sans relative pl-7 sm:pl-10 pb-10 sm:pb-14">
      {/* Vertical Timeline Spine Line */}
      {!isLast && (
        <div
          aria-hidden="true"
          className={`absolute left-[11px] sm:left-[13px] top-6 bottom-0 w-[1.5px] transition-colors duration-300 ${
            isCompleted || isSkipped ? 'bg-[#ACCFA3]' : 'bg-[#b7cdb0]'
          }`}
        />
      )}

      {/* Step Indicator Node on Timeline */}
      <div
        className={`absolute left-0 top-0.5 w-[23px] h-[23px] sm:w-[27px] sm:h-[27px] rounded-full flex items-center justify-center text-xs sm:text-xs transition-colors ${
          isCompleted
            ? 'bg-[#ACCFA3] text-[#29483d] border border-[#52764b] font-bold'
            : isSkipped
            ? 'border border-[#b7cdb0] bg-[#e4efdf] text-stone-500'
            : isCurrent
            ? 'border-2 border-[#744577] bg-[#F0E9B6] text-[#744577] font-bold'
            : 'border border-[#b7cdb0] bg-[#e4efdf] text-stone-400'
        }`}
      >
        {isCompleted ? '✓' : isSkipped ? '—' : isLocked ? '·' : ''}
      </div>

      {/* Section Content */}
      <section className="transition-all duration-200">
        {/* Section Heading Row */}
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <div className="flex items-baseline gap-2.5">
            <h3 className="text-2xl font-bold text-[#744577] ">
              {title}
            </h3>

            {isCompleted && (
              <span className="text-xs text-[#29483d] bg-[#ACCFA3] border border-[#91b587] px-2 py-0.5 rounded font-medium">
                Logged
              </span>
            )}
            {isSkipped && (
              <span className="text-sm text-stone-600 bg-stone-100 px-2 py-0.5 rounded">
                Skipped
              </span>
            )}
            {isCurrent && (
              <span className="text-xs text-[#744577] bg-[#F0E9B6] border border-[#c9bf89] px-2 py-0.5 rounded font-medium">
                Current
              </span>
            )}
            {isLocked && (
              <span className="text-xs text-stone-400">
                Locked
              </span>
            )}
          </div>

          <p className="text-sm text-stone-600 hidden sm:block">
            {subtitle}
          </p>
        </div>

        {/* LOCKED STATE */}
        {isLocked && (
          <div className="p-6 rounded-md border border-dashed border-[#91b587] bg-[#e4efdf] text-stone-500 text-xs">
            <p className="font-medium text-stone-700">{mealType} is locked</p>
            <p className="text-stone-500 mt-0.5">{unlockRequirement}</p>
          </div>
        )}

        {/* COMPLETED STATE */}
        {isCompleted && loggedMeal && (
          <div className="p-4 sm:p-5 rounded-md border border-[#91b587] bg-[#d5e8ce] ">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-xs text-[#744577] font-medium">
                    {loggedMeal.diningHall || 'Wiley'} · {mealType}
                  </span>
                  {loggedMeal.warningAllergens && loggedMeal.warningAllergens.length > 0 && (
                    <span className="text-[10px] bg-amber-100 text-amber-900 border border-amber-300 px-1.5 rounded">
                      Contains {loggedMeal.warningAllergens.join(', ')}
                    </span>
                  )}
                </div>

                <h4 className="text-lg font-semibold text-[#29483d]">
                  {loggedMeal.title}
                </h4>

                {loggedMeal.foodItems && loggedMeal.foodItems.length > 0 && (
                  <p className="text-xs text-stone-600 mt-1">
                    {loggedMeal.foodItems.join(' · ')}
                  </p>
                )}

                <div className="mt-2 text-xs text-stone-600 tabular-nums space-x-2">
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
          <div className="p-4 rounded-md border border-[#b7cdb0] bg-[#e4efdf] flex items-center justify-between text-xs">
            <span className="text-stone-600">
              Skipped {mealType.toLowerCase()} today <span className="text-stone-400">(0 kcal recorded)</span>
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
            <div className="flex flex-wrap items-baseline justify-between gap-2 pt-1">
              <div>
                <span className="text-base font-semibold text-[#40583b] block">
                  Meal ideas from {menuData?.location || 'Wiley'} Menu
                </span>
                <p className="text-sm text-stone-600 mt-0.5">
                  Balanced plate recommendations matching your {preferences?.calorieTarget || 2000} kcal target and {preferences?.dietaryPreference || 'general'} diet.
                </p>
              </div>

              {currentMealData && (
                <button
                  type="button"
                  onClick={() => setShowAllDishes(!showAllDishes)}
                  className="text-sm text-stone-600 hover:text-stone-800 underline cursor-pointer"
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
            ) : !currentMealData ||
    currentMealData.status === 'Closed' ||
    !currentMealData.stations?.length ? (
              <div className="p-6 rounded-md border border-[#b7cdb0] bg-[#e4efdf] text-left text-sm text-stone-600">
               <p className="font-medium text-stone-700">
                No {mealType.toLowerCase()} menu available
                for this dining court.
              </p>
                <p className="text-stone-500 mt-1">You can skip {mealType.toLowerCase()} today or switch dining courts above.</p>
              </div>
            ) : (
              <div className="p-6 rounded-md border border-[#b7cdb0] bg-[#e4efdf] text-left text-sm text-stone-600">
                No items in the menu match your exact combination of restrictions. You can skip {mealType.toLowerCase()} or adjust your filters above.
              </div>
            )}

            {/* Optional Expandable: Browse All Raw Station Dishes */}
            {showAllDishes && currentMealData && (
              <div className="mt-3 p-4 rounded-md border border-[#91b587] bg-[#dcebd5] space-y-3 animate-fade-in text-xs">
                <div className="flex items-baseline justify-between border-b border-[#b7cdb0] pb-2">
                  <span className="font-semibold text-stone-800">
                    All Dishes at {menuData?.location || 'Wiley'} ({mealType})
                  </span>
                  <span className="text-xs text-stone-400">
                    {currentMealData.hours?.startTime} – {currentMealData.hours?.endTime}
                  </span>
                </div>

                <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                  {currentMealData.stations.map((st, sIdx) => (
                    <div key={sIdx}>
                      <span className="text-base font-semibold text-[#40583b] block mb-1">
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
                              className={`p-2 rounded border bg-[#f5f8ef] flex items-center justify-between gap-2 ${
                                hasAllergen ? 'border-amber-300 bg-[#faf5d9]' : 'border-[#b7cdb0]'
                              }`}
                            >
                              <div className="min-w-0 break-words">
                                <span className="font-medium text-stone-800">{it.name}</span>
                                {hasAllergen && (
                                  <span className="ml-1.5 text-[10px] text-amber-800 font-semibold">
                                    ⚠️ {flagged.join(', ')}
                                  </span>
                                )}
                              </div>
                              <span className="text-sm text-stone-600 shrink-0">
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
            <div className="pt-3 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleSkip}
                className="text-sm text-stone-600 hover:text-stone-800 underline underline-offset-2 cursor-pointer"
              >
                Skip {mealType.toLowerCase()} today
              </button>

              <button
                type="button"
                disabled={!selectedPlate}
                onClick={handleConfirm}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  selectedPlate
                    ? 'bg-[#744577] hover:bg-[#603963] text-white cursor-pointer'
                    : 'bg-[#d5e8ce] text-[#65765f] cursor-not-allowed'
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
