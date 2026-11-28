
export default function TimelineStepper({
  steps,
  journey,
  preferences,
  totalCalories,
  onNavigateToSection,
}) {
  const calorieGoal = Number(preferences?.calorieTarget) || 2000;
  const progressPercent = Math.min(100, Math.round((totalCalories / calorieGoal) * 100));

  const getStepStatus = (stepId) => {
    if (stepId === 'summary') {
      const dinnerMeal = journey.meals.dinner;
      if (dinnerMeal) return 'unlocked';
      return 'locked';
    }

    const meal = journey.meals[stepId];

    if (meal) {
      return meal.status === 'consumed' ? 'completed' : 'skipped';
    }

    if (stepId === 'breakfast') return 'current';

    if (stepId === 'lunch') {
      return journey.meals.breakfast ? 'current' : 'locked';
    }

    if (stepId === 'dinner') {
      return journey.meals.lunch ? 'current' : 'locked';
    }

    return 'locked';
  };

  return (
    <nav
      aria-label="Daily progress"
      className="sticky top-0 z-20 -mx-4 sm:mx-0 px-4 py-3 mb-8 bg-[#ACCFA3] border border-[#91b587] sm:rounded-md font-sans"
    >

      {/* Meal navigation */}
      <div className="flex flex-wrap items-center gap-2">
        {steps.map((step, idx) => {
          const status = getStepStatus(step.id);
          const isClickable = status !== 'locked';

          return (
            <div key={step.id} className="flex items-center gap-2">
              <button
                type="button"
                disabled={!isClickable}
                aria-current={status === 'current' ? 'step' : undefined}
                onClick={() => isClickable && onNavigateToSection(step.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-sm border transition-colors ${
                  status === 'current'
                    ? 'bg-[#F0E9B6] border-[#744577] text-[#744577] font-semibold cursor-pointer'
                    : status === 'completed'
                    ? 'bg-[#84C5B1] border-[#659f8e] text-[#29483d] cursor-pointer'
                    : status === 'skipped'
                    ? 'border-transparent text-[#40583b] cursor-pointer'
                    : status === 'unlocked'
                    ? 'bg-[#744577] border-[#744577] text-white cursor-pointer'
                    : 'border-transparent text-[#52694b] cursor-not-allowed'
                }`}
              >
                <span className="text-xs">
                  {step.stepNumber}.
                </span>

                <span>{step.label}</span>

                {status === 'completed' && (
                  <span className="font-bold">✓</span>
                )}

                {status === 'skipped' && (
                  <span className="text-xs">(skip)</span>
                )}
              </button>

              {idx < steps.length - 1 && (
                <span className="text-[#52764b] text-xs select-none">
                  →
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Daily calorie tracker */}
      <div className="mt-3 pt-3 border-t border-[#91b587]">

        <div className="flex items-center justify-between gap-3 mb-2">
          <div className="flex flex-wrap items-baseline gap-1.5">
            <span className="text-lg font-bold text-[#744577]">
              {totalCalories.toLocaleString()}
            </span>

            <span className="text-sm text-[#40583b]">
              / {calorieGoal.toLocaleString()} kcal
            </span>
          </div>

          <span className="text-sm font-medium text-[#40583b]">
            {progressPercent}%
          </span>
        </div>

        <div className="w-full h-2.5 bg-[#edf4e9] border border-[#91b587] rounded-sm overflow-hidden">
          <div
            className="h-full bg-[#84C5B1] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

      </div>
    </nav>
  );
}
