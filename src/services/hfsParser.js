import { getNutritionForItem } from '../constants/nutritionDatabase.js';
import { getTodayDateString } from '../utils/storage.js';

/**
 * Builds the Purdue HFS API URL for a given dining hall and date.
 * Example: https://api.hfs.purdue.edu/menus/v2/locations/Wiley/2026-11-24
 *
 * Supported dining halls: "wiley", "hillenbrand", "ford", "windsor", "earhart"
 */
export function buildHfsMenuUrl(diningHall = 'Wiley', dateStr) {
  // Purdue HFS API requires capitalized dining hall names (e.g. "Wiley", not "wiley")
  const trimmed = diningHall?.trim() || 'Wiley';
  const formattedHall = trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();

  // Use the provided date or default to today (YYYY-MM-DD)
  const targetDate = dateStr || getTodayDateString();

  // In local browser dev with Vite proxy, use /purdue-api to bypass browser CORS restrictions
  const isBrowser = typeof window !== 'undefined';
  const isLocalhost =
    isBrowser &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  if (isLocalhost) {
    return `/purdue-api/menus/v2/locations/${formattedHall}/${targetDate}`;
  }

  return `https://api.hfs.purdue.edu/menus/v2/locations/${formattedHall}/${targetDate}`;
}

/**
 * Parses the JSON response from the Purdue HFS API into a simple menu object.
 * The API returns JSON by default (no Accept header needed).
 */
export function parseHfsMenuJson(jsonData) {
  if (!jsonData || typeof jsonData !== 'object') {
    throw new Error('Invalid menu data from Purdue HFS API');
  }

  const location = jsonData.Location || 'Purdue Dining Court';
  const date = jsonData.Date || '';

  const meals = [];

  // Loop through each meal (Breakfast, Lunch, Dinner)
  const mealList = jsonData.Meals || [];
  for (let i = 0; i < mealList.length; i++) {
    const mealObj = mealList[i];
    const mealName = mealObj.Name || '';
    const mealType = mealObj.Type || mealName;
    const mealStatus = mealObj.Status || 'Open';
    const startTime = mealObj.Hours?.StartTime || '';
    const endTime = mealObj.Hours?.EndTime || '';

    const stations = [];

    // Loop through each station (e.g. La Fonda, Classic Flavors, Chopstix)
    const stationList = mealObj.Stations || [];
    for (let j = 0; j < stationList.length; j++) {
      const stationObj = stationList[j];
      const stationName = stationObj.Name || 'General';

      const items = [];

      // Loop through each food item at the station
      const itemList = stationObj.Items || [];
      for (let k = 0; k < itemList.length; k++) {
        const itemObj = itemList[k];
        const id = itemObj.ID || '';
        const name = itemObj.Name || '';
        const isVegetarian = itemObj.IsVegetarian === true;

        // Check allergens (each allergen has a Name and a Value of true/false)
        const allergenList = itemObj.Allergens || [];
        const allergens = [];
        let isVegan = false;

        for (let a = 0; a < allergenList.length; a++) {
          const allergen = allergenList[a];
          if (allergen.Value === true && allergen.Name) {
            allergens.push(allergen.Name);
            if (allergen.Name.toLowerCase() === 'vegan') {
              isVegan = true;
            }
          }
        }

        // Look up estimated nutrition for this item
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
      }

      // Only include stations that have food items
      if (items.length > 0) {
        stations.push({ name: stationName, items });
      }
    }

    meals.push({
      name: mealName,
      type: mealType,
      status: mealStatus,
      hours: { startTime, endTime },
      stations,
    });
  }

  return { location, date, meals };
}

/**
 * Fetches and parses the live Purdue HFS menu for a given dining hall and date.
 *
 * Usage: fetchAndParseHfsMenu('Wiley', '2026-11-24')
 */

export async function fetchAndParseHfsMenu(
  diningHall = 'Wiley',
  dateStr
) {
  const url = buildHfsMenuUrl(diningHall, dateStr);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Failed to load menu for ${diningHall}: ${response.status}`
    );
  }

  const text = await response.text();

  const menu = text.trim().startsWith('<')
    ? parseLocalXmlFallback(text)
    : parseHfsMenuJson(JSON.parse(text));

  if (menu.location.toLowerCase() !== diningHall.toLowerCase()) {
    throw new Error('Incorrect dining hall returned');
  }

  return {
    ...menu,
    source: 'live',
  };
}


/**
 * Fallback XML parser used only for local backup files (/data/*.xml).
 * Only called if the live HFS API is unreachable.
 */
function parseLocalXmlFallback(xmlString) {
  if (!xmlString || typeof xmlString !== 'string') {
    throw new Error('Invalid XML fallback data');
  }

  let cleanXml = xmlString.trim();

  // Strip browser preview text if present
  const firstTagIndex = cleanXml.indexOf('<');
  if (firstTagIndex > 0) {
    cleanXml = cleanXml.substring(firstTagIndex);
  }

  // Sanitize unescaped ampersands
  const sanitizedXml = cleanXml.replace(/&(?!(?:amp|lt|gt|quot|apos);)/g, '&amp;');

  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(sanitizedXml, 'text/xml');

  const parserError = xmlDoc.querySelector('parsererror');
  if (parserError) {
    throw new Error(`XML parsing error in fallback: ${parserError.textContent}`);
  }

  const location = xmlDoc.querySelector('Location')?.textContent?.trim() || 'Purdue Dining Court';
  const date = xmlDoc.querySelector('Date')?.textContent?.trim() || '';

  const mealElements = xmlDoc.querySelectorAll('Meals > Meal');
  const meals = [];

  mealElements.forEach((mealEl) => {
    const mealName = mealEl.querySelector('Name')?.textContent?.trim() || '';
    const mealType = mealEl.querySelector('Type')?.textContent?.trim() || mealName;
    const mealStatus = mealEl.querySelector('Status')?.textContent?.trim() || 'Open';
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

        const allergenElements = itemEl.querySelectorAll('Allergens > Allergen');
        const allergens = [];
        let isVegan = false;

        allergenElements.forEach((aEl) => {
          const aName = aEl.querySelector('Name')?.textContent?.trim();
          const aVal = aEl.querySelector('Value')?.textContent?.trim() === 'true';
          if (aVal && aName) {
            allergens.push(aName);
            if (aName.toLowerCase() === 'vegan') isVegan = true;
          }
        });

        const nutrition = getNutritionForItem(name);
        items.push({ id, name, stationName, isVegetarian: isVegetarian || allergens.includes('Vegetarian'), isVegan, allergens, ...nutrition });
      });

      if (items.length > 0) {
        stations.push({ name: stationName, items });
      }
    });

    meals.push({ name: mealName, type: mealType, status: mealStatus, hours: { startTime, endTime }, stations });
  });

  return { location, date, meals };
}
