
export default function DailySummarySection({
  isUnlocked,
  journey,
  preferences,
  totalCalories,
  totalProtein = 0,
  totalCarbs = 0,
  totalFat = 0,
  onRestartJourney,
  onNavigateToMeal,
}) {
  const calorieGoal = Number(preferences?.calorieTarget) || 2000;
  const difference = totalCalories - calorieGoal;
  const percentOfGoal = Math.round((totalCalories / calorieGoal) * 100);

  const meals = [
    { key: 'breakfast', label: 'Breakfast', data: journey.meals.breakfast },
    { key: 'lunch', label: 'Lunch', data: journey.meals.lunch },
    { key: 'dinner', label: 'Dinner', data: journey.meals.dinner },
  ];

  return (
    <div id="section-summary" className="relative pl-7 sm:pl-10 pb-8 font-sans">

      {/* Timeline indicator */}
      <div
        className={`absolute left-0 top-1 w-[23px] h-[23px] sm:w-[27px] sm:h-[27px] rounded-full flex items-center justify-center text-sm ${
          isUnlocked
            ? 'bg-[#ACCFA3] border border-[#52764b] text-[#29483d]'
            : 'border border-[#b7c5b1] bg-[#edf4e9] text-stone-400'
        }`}
      >
        {isUnlocked ? '✓' : '·'}
      </div>

      <section>

        {/* Heading */}
        <div className="mb-4">
          <div className="flex items-center gap-3">
            <h3 className="font-sans text-2xl font-bold text-[#744577]">
              Daily summary
            </h3>

            <span className={`text-xs ${
              isUnlocked
                ? 'bg-[#ACCFA3] text-[#29483d] px-2 py-1 rounded'
                : 'text-stone-500'
            }`}>
              {isUnlocked ? 'Complete!' : 'Locked'}
            </span>
          </div>

          <p className="text-sm text-stone-600 mt-1">
            A little recap of what you ate today.
          </p>
        </div>

        {/* Locked state */}
        {!isUnlocked && (
          <div className="p-5 rounded-md border border-dashed border-[#ACCFA3] bg-[#e4efdf]">
            <p className="text-sm font-medium text-[#40583b]">
              Nothing to see here yet.
            </p>

            <p className="text-sm text-stone-600 mt-1">
              Complete or skip dinner to see your daily summary.
            </p>
          </div>
        )}

        {/* Daily summary */}
        {isUnlocked && (
          <div className="p-5 sm:p-6 rounded-lg border border-[#91b587] bg-[#dcebd5] space-y-6">

            {/* Calorie intake */}
            <div>
              <p className="text-sm font-medium text-[#40583b] mb-2">
                Calories today
              </p>

              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-4xl font-bold text-[#744577] tabular-nums">
                  {totalCalories.toLocaleString()}
                </span>

                <span className="text-sm text-stone-600">
                  / {calorieGoal.toLocaleString()} kcal
                </span>
              </div>

              <div className="w-full bg-[#f5f8f1] border border-[#91b587] rounded-md h-4 overflow-hidden mt-3">
                <div
                  className="h-full bg-[#84C5B1] transition-all duration-300"
                  style={{
                    width: `${Math.max(0, Math.min(100, percentOfGoal))}%`
                  }}
                />
              </div>

              <div className="flex flex-wrap justify-between gap-2 mt-2 text-sm text-[#40583b]">
                <span>
                  {Math.abs(difference) <= 50
                    ? 'On target!'
                    : difference > 0
                    ? `${difference.toLocaleString()} kcal over target`
                    : `${Math.abs(difference).toLocaleString()} kcal remaining`}
                </span>

                <span>{percentOfGoal}%</span>
              </div>
            </div>

            {/* Macronutrients */}
            <div>
              <h4 className="text-sm font-semibold text-[#40583b] mb-3">
                Your macros
              </h4>

              <div className="flex flex-wrap gap-3">

                <div className="flex-1 min-w-[85px] p-3 bg-[#84C5B1] border border-[#659f8e] rounded-md">
                  <p className="text-sm text-[#29483d]">
                    Protein
                  </p>
                  <p className="text-2xl font-semibold text-[#29483d]">
                    {totalProtein}g
                  </p>
                </div>

                <div className="flex-1 min-w-[85px] p-3 bg-[#F0E9B6] border border-[#c9bf89] rounded-md">
                  <p className="text-sm text-stone-700">
                    Carbs
                  </p>
                  <p className="text-2xl font-semibold text-stone-800">
                    {totalCarbs}g
                  </p>
                </div>

                <div className="flex-1 min-w-[85px] p-3 bg-[#ACCFA3] border border-[#91b587] rounded-md">
                  <p className="text-sm text-[#40583b]">
                    Fat
                  </p>
                  <p className="text-2xl font-semibold text-[#40583b]">
                    {totalFat}g
                  </p>
                </div>

              </div>
            </div>

            {/* Meal recap */}
            <div className="border-t border-[#91b587] pt-4">
              <h4 className="text-lg font-semibold text-[#744577] mb-2">
                What you ate
              </h4>

              <div className="divide-y divide-[#b7cdb0]">
                {meals.map((m) => {
                  const isConsumed = m.data?.status === 'consumed';
                  const isSkipped = m.data?.status === 'skipped';

                  return (
                    <div
                      key={m.key}
                      className="py-3 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-[#40583b] text-sm">
                          {m.label}
                        </p>

                        <p className="text-sm text-stone-600 mt-0.5 break-words">
                          {isConsumed
                            ? m.data.title
                            : isSkipped
                            ? 'Skipped'
                            : 'Pending'}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-sm text-stone-700 tabular-nums">
                          {isConsumed ? `${m.data.calories} kcal` : '0 kcal'}
                        </span>

                        <button
                          type="button"
                          onClick={() => onNavigateToMeal(m.key)}
                          className="text-sm text-[#744577] underline underline-offset-2 cursor-pointer"
                        >
                          Edit
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Reset button */}
            <div className="pt-4 border-t border-[#91b587] flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-[#40583b]">
                That's it for today!
              </span>

              <button
                type="button"
                onClick={onRestartJourney}
                className="px-3 py-2 text-sm font-medium text-[#744577] border border-[#744577] rounded-md hover:bg-[#744577] hover:text-white transition-colors cursor-pointer"
              >
                Start over
              </button>
            </div>

          </div>
        )}
      </section>
    </div>
  );
}
