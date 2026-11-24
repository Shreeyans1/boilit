import { getNutritionForItem } from '../constants/nutritionDatabase';

/**
 * Generic Purdue HFS Menu XML Parser
 * 
 * Works with wiley-menu.xml and any future Purdue Dining Court HFS XML feed.
 * Parses Location, Date, Meal periods, Stations, Items, and Allergens.
 */
export function parseHfsMenuXml(xmlString) {
  if (!xmlString || typeof xmlString !== 'string') {
    throw new Error('Invalid XML string provided to parseHfsMenuXml');
  }

  // Sanitize any unescaped ampersands in station/item names (e.g. "Romeo & Parmesan")
  const sanitizedXml = xmlString.replace(/&(?!(?:amp|lt|gt|quot|apos);)/g, '&amp;');

  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(sanitizedXml, 'text/xml');

  const parserError = xmlDoc.querySelector('parsererror');
  if (parserError) {
    throw new Error(`XML parsing error: ${parserError.textContent}`);
  }

  const location = xmlDoc.querySelector('Location')?.textContent?.trim() || 'Purdue Dining Court';
  const date = xmlDoc.querySelector('Date')?.textContent?.trim() || '';

  const mealElements = xmlDoc.querySelectorAll('Meals > Meal');
  const meals = [];

  mealElements.forEach((mealEl) => {
    const mealName = mealEl.querySelector('Name')?.textContent?.trim() || '';
    const mealType = mealEl.querySelector('Type')?.textContent?.trim() || mealName;
    const startTime = mealEl.querySelector('Hours > StartTime')?.textContent?.trim() || '';
    const endTime = mealEl.querySelector('Hours > EndTime')?.textContent?.trim() || '';

    const stationElements = mealEl.querySelectorAll('Stations > Station');
    const stations = [];

    stationElements.forEach((stationEl) => {
      const stationName = stationEl.querySelector('Name')?.textContent?.trim() || 'General';
      const itemElements = stationEl.querySelectorAll('Items > Item');
      const items = [];

      itemElements.forEach((itemEl) => {
        const id = itemEl.querySelector('ID')?.textContent?.trim() || '';
        const name = itemEl.querySelector('Name')?.textContent?.trim() || '';
        const isVegetarianRaw = itemEl.querySelector('IsVegetarian')?.textContent?.trim();
        const isVegetarian = isVegetarianRaw === 'true';

        // Extract allergens where Value is true
        const allergenElements = itemEl.querySelectorAll('Allergens > Allergen');
        const allergens = [];
        let isVegan = false;

        allergenElements.forEach((aEl) => {
          const aName = aEl.querySelector('Name')?.textContent?.trim();
          const aVal = aEl.querySelector('Value')?.textContent?.trim() === 'true';
          if (aVal && aName) {
            allergens.push(aName);
            if (aName.toLowerCase() === 'vegan') {
              isVegan = true;
            }
          }
        });

        // Enrich with nutrition lookup from database
        const nutrition = getNutritionForItem(name);

        items.push({
          id,
          name,
          stationName,
          isVegetarian: isVegetarian || allergens.includes('Vegetarian'),
          isVegan,
          allergens,
          ...nutrition,
        });
      });

      if (items.length > 0) {
        stations.push({
          name: stationName,
          items,
        });
      }
    });

    meals.push({
      name: mealName,
      type: mealType,
      hours: { startTime, endTime },
      stations,
    });
  });

  return {
    location,
    date,
    meals,
  };
}

/**
 * Loads and parses menu XML from a file path or live URL
 */
export async function fetchAndParseHfsMenu(url = '/data/wiley-menu.xml') {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to load HFS menu from ${url}: ${response.statusText}`);
  }
  const xmlText = await response.text();
  return parseHfsMenuXml(xmlText);
}
