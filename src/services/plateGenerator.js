/**
 * Simple Meal Suggestion Generator for BoilIt (CS 19300)
 * 
 * Takes the menu for a meal (Breakfast, Lunch, or Dinner) and the user's
 * preferences (calories, diet, allergies), and creates 2-3 simple meal suggestions.
 */

// Helper to check if an item contains any of the user's allergies
export function getFlaggedAllergens(itemAllergens = [], userAllergies = []) {
  if (!userAllergies || userAllergies.length === 0) return [];
  const userLower = userAllergies.map((a) => a.toLowerCase());
  return itemAllergens.filter((allergen) =>
    userLower.includes(allergen.toLowerCase())
  );
}

// Helper to check if an item matches the user's diet
function matchesDiet(item, dietaryPreference) {
  if (dietaryPreference === 'Vegan') {
    return item.isVegan === true;
  }
  if (dietaryPreference === 'Vegetarian') {
    return item.isVegetarian === true || item.isVegan === true;
  }
  return true; // "No preference" allows all items
}

/**
 * Generates 1 to 3 balanced plates from the dining court menu
 */
export function generateBalancedPlates(mealData, preferences, locationName = 'Wiley') {
  if (!mealData || !mealData.stations) return [];

  const calorieTarget = Number(preferences?.calorieTarget) || 2000;
  const dietaryPreference = preferences?.dietaryPreference || 'No preference';
  const userAllergies = preferences?.allergies || [];

  // 1. Calculate calorie target for this meal:
  // Breakfast = 25% of daily calories, Lunch = 35%, Dinner = 40%
  let mealMultiplier = 0.35;
  if (mealData.name === 'Breakfast') {
    mealMultiplier = 0.25;
  } else if (mealData.name === 'Dinner') {
    mealMultiplier = 0.40;
  }
  const targetCalories = Math.round(calorieTarget * mealMultiplier);

  const suggestions = [];

  // 2. Loop through each dining station (e.g. La Fonda, Classic Flavors, Chopstix)
  for (let i = 0; i < mealData.stations.length; i++) {
    const station = mealData.stations[i];

    // Skip dessert stations and allergy bread request stations as main meal plates
    if (station.name === 'Delectables' || station.name === 'By Request') {
      continue;
    }

    // Filter items at this station that match the user's diet
    const eligibleItems = [];
    for (let j = 0; j < station.items.length; j++) {
      const item = station.items[j];
      if (matchesDiet(item, dietaryPreference)) {
        const flagged = getFlaggedAllergens(item.allergens, userAllergies);
        eligibleItems.push({
          ...item,
          flaggedAllergens: flagged,
        });
      }
    }

    // If this station has eligible food, bundle up to 3 items into a meal plate
    if (eligibleItems.length > 0) {
      const plateItems = eligibleItems.slice(0, 3);

      // Sum up the calories and macros with a basic loop
      let totalCalories = 0;
      let totalProtein = 0;
      let totalCarbs = 0;
      let totalFat = 0;
      const warningAllergens = [];

      for (let k = 0; k < plateItems.length; k++) {
        const item = plateItems[k];
        totalCalories += item.calories || 0;
        totalProtein += item.protein || 0;
        totalCarbs += item.carbs || 0;
        totalFat += item.fat || 0;

        if (item.flaggedAllergens && item.flaggedAllergens.length > 0) {
          item.flaggedAllergens.forEach((alg) => {
            if (!warningAllergens.includes(alg)) {
              warningAllergens.push(alg);
            }
          });
        }
      }

      // Plate title from the first 1-2 items
      const title =
        plateItems.length > 1
          ? `${plateItems[0].name} & ${plateItems[1].name}`
          : plateItems[0].name;

      suggestions.push({
        id: `plate-${mealData.name}-${suggestions.length}`,
        title,
        mealType: mealData.name,
        location: locationName,
        stationName: station.name,
        items: plateItems,
        calories: totalCalories,
        protein: totalProtein,
        carbs: totalCarbs,
        fat: totalFat,
        targetCalories,
        warningAllergens,
        isAllergenSafe: warningAllergens.length === 0,
        isVegetarian: plateItems.every((it) => it.isVegetarian),
        isVegan: plateItems.every((it) => it.isVegan),
        calorieDifference: Math.abs(totalCalories - targetCalories),
      });
    }
  }

  // 3. Sort recommendations:
  // Put allergen-safe plates first, then sort by closest to the calorie target
  suggestions.sort((a, b) => {
    if (a.isAllergenSafe !== b.isAllergenSafe) {
      return a.isAllergenSafe ? -1 : 1;
    }
    return a.calorieDifference - b.calorieDifference;
  });

  // Return top 2 to 3 suggestions
  return suggestions.slice(0, 3);
}
