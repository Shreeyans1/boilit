export function getFlaggedAllergens(itemAllergens = [], userAllergies = []) {
  if (!userAllergies || userAllergies.length === 0) return [];
  const userLower = userAllergies.map((a) => a.toLowerCase());
  return itemAllergens.filter((allergen) =>
    userLower.includes(allergen.toLowerCase())
  );
}

function matchesDiet(item, dietaryPreference) {
  if (dietaryPreference === 'Vegan') {
    return item.isVegan === true;
  }
  if (dietaryPreference === 'Vegetarian') {
    return item.isVegetarian === true || item.isVegan === true;
  }
  return true;
}

export function generateBalancedPlates(mealData, preferences, locationName = 'Wiley') {
  if (!mealData || !mealData.stations) return [];

  const calorieTarget = Number(preferences?.calorieTarget) || 2000;
  const dietaryPreference = preferences?.dietaryPreference || 'No preference';
  const userAllergies = preferences?.allergies || [];

  // Split daily calories into 25%, 35% and 40%
  let mealMultiplier = 0.35;
  if (mealData.name === 'Breakfast') {
    mealMultiplier = 0.25;
  } else if (mealData.name === 'Dinner') {
    mealMultiplier = 0.40;
  }
  const targetCalories = Math.round(calorieTarget * mealMultiplier);

  const suggestions = [];

  for (let i = 0; i < mealData.stations.length; i++) {
    const station = mealData.stations[i];

    // Skip dessert and special request stations
    if (station.name === 'Delectables' || station.name === 'By Request') {
      continue;
    }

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

    if (eligibleItems.length > 0) {
      const plateItems = eligibleItems.slice(0, 3);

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

  // Prioritize plates without flagged allergens
  suggestions.sort((a, b) => {
    if (a.isAllergenSafe !== b.isAllergenSafe) {
      return a.isAllergenSafe ? -1 : 1;
    }
    return a.calorieDifference - b.calorieDifference;
  });

  return suggestions.slice(0, 3);
}