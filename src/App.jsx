import { useState, useEffect, useMemo, useCallback } from 'react';
import Notification from './components/Notification';
import Header from './components/Header';
import TimelineStepper from './components/TimelineStepper';
import MealSection from './components/MealSection';
import DailySummarySection from './components/DailySummarySection';
import { MEAL_STEPS, INITIAL_PREFERENCES_STATE } from './constants/boilitData';
import { fetchAndParseHfsMenu } from './services/hfsParser';
import {
  getTodayDateString,
  loadUserPreferences,
  saveUserPreferences,
  loadDailyJourney,
  saveDailyJourney,
  clearDailyJourney,
} from './utils/storage';

function App() {
  const todayStr = useMemo(() => getTodayDateString(), []);

  const [notification, setNotification] = useState(null);

  const notify = (title, message, type = 'success') => {
    setNotification({ title, message, type });
  };

  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(() => setNotification(null), 3000);
    return () => clearTimeout(timer);
  }, [notification]);

  // 1. User Preferences State (persisted across sessions)
  const [preferences, setPreferences] = useState(
    INITIAL_PREFERENCES_STATE
  );

  // 2. Daily Journey State (date-keyed in localStorage)
  const [journey, setJourney] = useState({
    date: todayStr,
    meals: {
      breakfast: null,
      lunch: null,
      dinner: null
    }
  });

  // 3. HFS Menu Data State (dynamically parsed from XML)
  const [selectedHall, setSelectedHall] = useState('Wiley');
  const [selectedDate, setSelectedDate] = useState(() => getTodayDateString());
  const [menuData, setMenuData] = useState(null);
  const [menuLoading, setMenuLoading] = useState(true);
  const [menuError, setMenuError] = useState(null);

  // Load and parse live Purdue HFS Menu XML
  useEffect(() => {
    let isCancelled = false;

    async function loadMenu() {
      try {
        setMenuLoading(true);
        setMenuError(null);
        setMenuData(null);
        // Connects to Purdue HFS API: https://api.hfs.purdue.edu/menus/v2/locations/{hall}/{date}
        const parsed = await fetchAndParseHfsMenu(selectedHall, selectedDate);
        if (!isCancelled) {
          setMenuData(parsed);
        }
      } catch (err) {
        if (!isCancelled) {
          console.error('Failed to load Purdue HFS menu:', err);
          setMenuError(err.message);
        }
      } finally {
        if (!isCancelled) {
          setMenuLoading(false);
        }
      }
    }

    loadMenu();

    return () => {
      isCancelled = true;
    };
  }, [selectedHall, selectedDate]);

  // Save journey whenever it changes
  // useEffect(() => {
  //   saveDailyJourney(todayStr, journey);
  // }, [journey, todayStr]);

  // Subtle smooth scroll helper
  const scrollToSection = useCallback((sectionKey) => {
    setTimeout(() => {
      const el = document.getElementById(`section-${sectionKey}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
  }, []);

  // Handler: Update and persist user preferences
  const handleSavePreferences = (newPrefs) => {
    setPreferences(newPrefs);
    notify("Preferences updated", "Your meal suggestions have been refreshed.");
  };

  // Determine the status of each meal in the journey
  // 'completed' | 'skipped' | 'current' | 'locked'
  const getMealStatus = (stepKey) => {
    const meal = journey.meals[stepKey];
    if (meal) {
      return meal.status === 'consumed' ? 'completed' : 'skipped';
    }

    if (stepKey === 'breakfast') {
      return 'current';
    }

    if (stepKey === 'lunch') {
      return journey.meals.breakfast ? 'current' : 'locked';
    }

    if (stepKey === 'dinner') {
      return journey.meals.lunch ? 'current' : 'locked';
    }

    return 'locked';
  };

  const isSummaryUnlocked = Boolean(journey.meals.dinner);

  // Handler: Confirm a meal
  const handleConfirmMeal = (mealPayload) => {
    const { mealKey } = mealPayload;
    const previousCalories = Object.values(journey.meals)
      .filter(meal => meal?.status === 'consumed')
      .reduce((sum, meal) => sum + (meal.calories || 0), 0);
    const nextCalories = previousCalories - (journey.meals[mealKey]?.calories || 0) + mealPayload.calories;
    const goal = Number(preferences?.calorieTarget) || 2000;
    const reachedGoal = previousCalories < goal && nextCalories >= goal;
    const message = [
      `${mealPayload.calories} kcal logged.`,
      reachedGoal ? 'Daily calorie target reached.' : '',
      mealKey === 'dinner' ? 'Your daily summary is ready.' : '',
    ].filter(Boolean).join(' ');
    notify(`${mealPayload.mealType} logged!`, message);

    setJourney((prev) => {
      const updatedMeals = {
        ...prev.meals,
        [mealKey]: mealPayload,
      };

      return {
        ...prev,
        meals: updatedMeals,
      };
    });

    if (mealKey === 'breakfast') {
      scrollToSection('lunch');
    } else if (mealKey === 'lunch') {
      scrollToSection('dinner');
    } else if (mealKey === 'dinner') {
      scrollToSection('summary');
    }
  };

  // Handler: Skip a meal
  const handleSkipMeal = (skipPayload) => {
    const { mealKey } = skipPayload;
    notify(`${skipPayload.mealType} skipped`, mealKey === 'dinner'
      ? 'Your daily summary is ready.' : 'No calories recorded for this meal.', 'info');

    setJourney((prev) => {
      const updatedMeals = {
        ...prev.meals,
        [mealKey]: skipPayload,
      };

      return {
        ...prev,
        meals: updatedMeals,
      };
    });

    if (mealKey === 'breakfast') {
      scrollToSection('lunch');
    } else if (mealKey === 'lunch') {
      scrollToSection('dinner');
    } else if (mealKey === 'dinner') {
      scrollToSection('summary');
    }
  };

  // Handler: Undo / Edit a logged meal
  const handleUndoMeal = (mealKey) => {
    setJourney((prev) => {
      const updatedMeals = { ...prev.meals };
      updatedMeals[mealKey] = null;

      if (mealKey === 'breakfast') {
        updatedMeals.lunch = null;
        updatedMeals.dinner = null;
      } else if (mealKey === 'lunch') {
        updatedMeals.dinner = null;
      }

      return {
        ...prev,
        meals: updatedMeals,
      };
    });

    notify("Meal reopened", "You can choose a different plate.", "info");
    scrollToSection(mealKey);
  };

  // Handler: Reset today's journey
  const handleRestartJourney = () => {
    setJourney({
      date: todayStr,
      meals: {
        breakfast: null,
        lunch: null,
        dinner: null
      }
    });

    notify('Day restarted', 'Your meal log has been cleared.', 'info');
    scrollToSection('breakfast');
  };

  // Calculate live nutrition totals across all consumed meals
  const totals = useMemo(() => {
    const consumedMeals = Object.values(journey.meals).filter(
      (m) => m && m.status === 'consumed'
    );

    return consumedMeals.reduce(
      (acc, meal) => ({
        calories: acc.calories + (meal.calories || 0),
        protein: acc.protein + (meal.protein || 0),
        carbs: acc.carbs + (meal.carbs || 0),
        fat: acc.fat + (meal.fat || 0),
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  }, [journey.meals]);

  return (
    <div className="min-h-screen bg-[#edf4e9] text-stone-900 font-sans py-3 px-3 sm:px-4">
      <Notification notification={notification} onClose={() => setNotification(null)} />
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <Header menuLocation={menuData?.location || selectedHall} menuDate={menuData?.date || selectedDate} />

        {/* Live Dining Court & Date Selector */}
        <div className="mb-3 pb-3 border-b border-[#91b587] space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm text-stone-700">
            <span className="text-lg font-bold text-[#744577]">Pick a dining court</span>
            <div className="flex items-center gap-2">
              <span>Date:</span>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => {
                  if (e.target.value) setSelectedDate(e.target.value);
                }}
                className="text-sm text-stone-800 bg-[#f5faf2] border border-[#744577]/40 rounded-sm px-2 py-1 focus:ring-2 focus:ring-[#744577] outline-none cursor-pointer"
              />
              {selectedDate !== todayStr && (
                <button
                  type="button"
                  onClick={() => setSelectedDate(todayStr)}
                  className="text-[#744577] underline font-medium text-sm cursor-pointer"
                >
                  Today
                </button>
              )}
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {['Wiley', 'Earhart', 'Ford', 'Hillenbrand', 'Windsor'].map((hall) => {
              const isSelected = selectedHall.toLowerCase() === hall.toLowerCase();
              return (
                <button
                  key={hall}
                  type="button"
                  onClick={() => setSelectedHall(hall)}
                  aria-pressed={isSelected}
                  className={`px-3 py-1.5 text-sm font-medium rounded-sm border transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[#744577] ${
                    isSelected
                      ? 'bg-[#744577] border-[#744577] text-white font-semibold'
                      : 'bg-[#f5faf2] border-[#744577]/30 text-stone-700 hover:bg-[#ACCFA3]'
                  }`}
                >
                  {hall}
                </button>
              );
            })}
          </div>
        </div>

        {/* Stepper & Calorie Status */}
        <TimelineStepper
          steps={MEAL_STEPS}
          journey={journey}
          preferences={preferences}
          totalCalories={totals.calories}
          onNavigateToSection={scrollToSection}
        />

        {/* Menu Loading or Error Notice */}
        {menuLoading && (
          <div className="p-2 rounded-sm border-l-4 border-[#84C5B1] bg-[#84C5B1]/45 text-sm text-stone-700 mb-3 flex items-center justify-between">
            <span>Connecting to Purdue HFS ({selectedHall})...</span>
            <span className="inline-block animate-pulse text-[#744577]">●</span>
          </div>
        )}

        {menuError && (
          <div className="p-2 rounded-sm border-l-4 border-[#744577] bg-[#F0E9B6] text-sm text-stone-800 mb-3">
            <span className="font-semibold block mb-0.5">Could not load live menu for {selectedHall}:</span>
            <span>{menuError}</span>
          </div>
        )}

        {/* Vertical Timeline Journey */}
        <main className="relative">
          {/* Step 1: Breakfast */}
          <MealSection
            mealKey="breakfast"
            mealType="Breakfast"
            title="Breakfast"
            subtitle="Choose what you ate or skip ahead to lunch."
            status={getMealStatus('breakfast')}
            unlockRequirement="Available from the start of your day."
            loggedMeal={journey.meals.breakfast}
            preferences={preferences}
            menuData={menuData}
            onSavePreferences={handleSavePreferences}
            onConfirmMeal={handleConfirmMeal}
            onSkipMeal={handleSkipMeal}
            onUndoMeal={() => handleUndoMeal('breakfast')}
            isLast={false}
          />

          {/* Step 2: Lunch */}
          <MealSection
            mealKey="lunch"
            mealType="Lunch"
            title="Lunch"
            subtitle="Midday dining court meal."
            status={getMealStatus('lunch')}
            unlockRequirement="Complete or skip breakfast to unlock lunch."
            loggedMeal={journey.meals.lunch}
            preferences={preferences}
            menuData={menuData}
            onSavePreferences={handleSavePreferences}
            onConfirmMeal={handleConfirmMeal}
            onSkipMeal={handleSkipMeal}
            onUndoMeal={() => handleUndoMeal('lunch')}
            isLast={false}
          />

          {/* Step 3: Dinner */}
          <MealSection
            mealKey="dinner"
            mealType="Dinner"
            title="Dinner"
            subtitle="Evening dining court meal."
            status={getMealStatus('dinner')}
            unlockRequirement="Complete or skip lunch to unlock dinner."
            loggedMeal={journey.meals.dinner}
            preferences={preferences}
            menuData={menuData}
            onSavePreferences={handleSavePreferences}
            onConfirmMeal={handleConfirmMeal}
            onSkipMeal={handleSkipMeal}
            onUndoMeal={() => handleUndoMeal('dinner')}
            isLast={false}
          />

          {/* Step 4: Daily Summary */}
          <DailySummarySection
            isUnlocked={isSummaryUnlocked}
            journey={journey}
            preferences={preferences}
            totalCalories={totals.calories}
            totalProtein={totals.protein}
            totalCarbs={totals.carbs}
            totalFat={totals.fat}
            onRestartJourney={handleRestartJourney}
            onNavigateToMeal={scrollToSection}
          />
        </main>

        {/* Footer */}
        <footer className="mt-4 pt-2 border-t border-[#52764b]/40 text-sm text-stone-600 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
          <span>BoilIt · Purdue University CS 19300</span>
          <span className="text-stone-600">
            {menuData ? `${menuData.location} Dining Court Data (${menuData.date})` : 'Purdue HFS Feed'}
          </span>
        </footer>
      </div>
    </div>
  );
}

export default App;
