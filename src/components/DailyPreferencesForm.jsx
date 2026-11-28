import { useState } from 'react';
import {
  DIETARY_PREFERENCES,
  FOOD_ALLERGIES,
  CALORIE_PRESETS,
} from '../constants/boilitData';

export default function DailyPreferencesForm({
  preferences,
  onSavePreferences,
  initialCollapsed = false,
}) {
  const [isEditing, setIsEditing] = useState(!initialCollapsed);
  const [formData, setFormData] = useState({
    calorieTarget: preferences?.calorieTarget ? String(preferences.calorieTarget) : '2000',
    dietaryPreference: preferences?.dietaryPreference || 'No preference',
    allergies: preferences?.allergies ? [...preferences.allergies] : [],
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    const raw = formData.calorieTarget;
    if (!raw || raw.trim() === '') {
      newErrors.calorieTarget = 'Daily calorie target is required.';
    } else {
      const parsed = Number(raw);
      if (Number.isNaN(parsed) || parsed <= 0) {
        newErrors.calorieTarget = 'Enter a positive number greater than 0.';
      } else if (!Number.isInteger(parsed)) {
        newErrors.calorieTarget = 'Enter a whole number.';
      } else if (parsed > 10000) {
        newErrors.calorieTarget = 'Enter a realistic target under 10,000 kcal.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCalorieChange = (e) => {
    const val = e.target.value;
    setFormData((prev) => ({ ...prev, calorieTarget: val }));
    if (errors.calorieTarget) setErrors((prev) => ({ ...prev, calorieTarget: undefined }));
  };

  const handlePresetClick = (preset) => {
    setFormData((prev) => ({ ...prev, calorieTarget: String(preset) }));
    if (errors.calorieTarget) setErrors((prev) => ({ ...prev, calorieTarget: undefined }));
  };

  const handleDietSelect = (id) => {
    setFormData((prev) => ({ ...prev, dietaryPreference: id }));
  };

  const handleAllergyToggle = (id) => {
    setFormData((prev) => {
      const exists = prev.allergies.includes(id);
      return {
        ...prev,
        allergies: exists
          ? prev.allergies.filter((a) => a !== id)
          : [...prev.allergies, id],
      };
    });
  };

  const handleClearAllergies = () => {
    setFormData((prev) => ({ ...prev, allergies: [] }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const sanitized = {
      calorieTarget: Number(formData.calorieTarget),
      dietaryPreference: formData.dietaryPreference,
      allergies: [...formData.allergies],
    };

    onSavePreferences(sanitized);
    setIsEditing(false);
  };

  // Collapsed: Warm cream summary row
  if (!isEditing) {
    return (
      <div className="py-3 px-4 mb-3 rounded-md bg-[#F0E9B6] border border-[#744577]/30 text-sm font-sans">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-stone-700">
            <span className="font-semibold text-white bg-[#744577] text-xs px-2 py-1 rounded-sm">
              Profile
            </span>
            <span className="text-stone-300 hidden sm:inline">|</span>
            <span>
              <strong className="font-semibold text-[#744577] tabular-nums">
                {formData.calorieTarget} kcal
              </strong>{' '}
              target
            </span>
            <span className="text-stone-300 hidden sm:inline">·</span>
            <span>{formData.dietaryPreference}</span>
            <span className="text-stone-300 hidden sm:inline">·</span>
            <span className="text-stone-600">
              {formData.allergies.length === 0
                ? 'No allergies selected'
                : `${formData.allergies.length} excluded`}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="self-start sm:self-center font-medium text-[#744577] hover:text-[#603763] underline underline-offset-2 cursor-pointer"
          >
            Edit
          </button>
        </div>
      </div>
    );
  }

  // Expanded Form: Open, intentional layout
  return (
    <div className="mb-3 p-4 sm:p-6 rounded-lg border border-[#744577]/30 bg-[#fffdf5] font-sans">
      <div className="flex items-start justify-between gap-3 border-b border-[#744577]/20 pb-4 mb-5">
        <div>
          <h3 className="text-xl font-bold text-[#744577] tracking-tight">
            Your food goals
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Set these once for the whole day.
          </p>
        </div>
        {initialCollapsed && (
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="text-xs text-stone-500 hover:text-stone-800 cursor-pointer"
          >
            Cancel
          </button>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* 1. Daily Calorie Target */}
        <div>
          <div className="flex items-baseline justify-between mb-1.5">
            <label
              htmlFor="dailyCalorieTarget"
              className="text-sm font-semibold text-stone-800"
            >
              Daily calorie target
            </label>
            <span className="text-xs text-stone-600">kcal / day</span>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <input
              id="dailyCalorieTarget"
              type="number"
              min="1"
              step="1"
              placeholder="2000"
              value={formData.calorieTarget}
              onChange={handleCalorieChange}
              aria-invalid={errors.calorieTarget ? 'true' : 'false'}
              className={`w-full sm:w-40 px-3 py-2 rounded-md border text-lg font-semibold tabular-nums text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#744577] transition-colors ${
                errors.calorieTarget
                  ? 'border-red-400 bg-red-50/20'
                  : 'border-stone-300 focus:border-[#744577]'
              }`}
            />

            {/* Presets */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] text-stone-400 hidden sm:inline mr-1">Presets:</span>
              {CALORIE_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handlePresetClick(preset)}
                  className={`text-sm px-3 py-1.5 rounded-md border tabular-nums transition-colors cursor-pointer ${
                    formData.calorieTarget === String(preset)
                      ? 'bg-[#F0E9B6] text-stone-900 border-[#744577] font-semibold'
                      : 'bg-white hover:bg-[#F0E9B6]/50 text-stone-700 border-stone-300'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {errors.calorieTarget && (
            <p className="text-xs text-red-600 mt-1">{errors.calorieTarget}</p>
          )}
        </div>

        {/* 2. Dietary Preference */}
        <div>
          <label className="text-sm font-semibold text-stone-800 block mb-1.5">
            Dietary preference
          </label>
          <div className="flex flex-wrap gap-2">
            {DIETARY_PREFERENCES.map((diet) => {
              const isSelected = formData.dietaryPreference === diet.id;
              return (
                <button
                  key={diet.id}
                  type="button"
                  onClick={() => handleDietSelect(diet.id)}
                  aria-pressed={isSelected}
                  className={`px-3 py-2 rounded-md border text-left transition-colors cursor-pointer grow sm:grow-0 ${
                    isSelected
                      ? 'border-[#744577] bg-[#ACCFA3] text-stone-900'
                      : 'border-stone-300 bg-white hover:bg-[#ACCFA3]/30 text-stone-700'
                  }`}
                >
                  <div className="text-sm font-medium">{diet.label}</div>
                  <div className="text-xs text-stone-700 mt-0.5">{diet.description}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Food Allergies */}
        <div>
          <div className="flex items-baseline justify-between mb-1.5">
            <label className="text-sm font-semibold text-stone-800">
              Food allergies &amp; restrictions
            </label>
            {formData.allergies.length > 0 && (
              <button
                type="button"
                onClick={handleClearAllergies}
                className="text-[11px] text-stone-500 hover:text-stone-800"
              >
                Clear all
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {FOOD_ALLERGIES.map((allergy) => {
              const isChecked = formData.allergies.includes(allergy.id);
              return (
                <button
                  key={allergy.id}
                  type="button"
                  onClick={() => handleAllergyToggle(allergy.id)}
                  aria-pressed={isChecked}
                  className={`px-3 py-1.5 rounded-md border text-sm text-center transition-colors cursor-pointer ${
                    isChecked
                      ? 'border-[#37695b] bg-[#84C5B1] text-stone-900 font-semibold'
                      : 'border-stone-300 bg-white text-stone-700 hover:border-[#744577]'
                  }`}
                >
                  {allergy.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Save button */}
        <div className="pt-4 border-t border-[#744577]/20 flex items-center justify-start">
          <button
            type="submit"
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#744577] hover:bg-[#603763] rounded-md transition-colors cursor-pointer"
          >
            Save preferences
          </button>
        </div>
      </form>
    </div>
  );
}
