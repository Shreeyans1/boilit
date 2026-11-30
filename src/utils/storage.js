const PREFERENCES_KEY = 'boilit_user_preferences';
const JOURNEY_KEY_PREFIX = 'boilit_journey_';

export function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatFriendlyDate(dateStr) {
  try {
    const [year, month, day] = dateStr.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

export function loadUserPreferences() {
  try {
    const raw = localStorage.getItem(PREFERENCES_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (err) {
    console.warn('Could not load BoilIt preferences from localStorage:', err);
    return null;
  }
}

export function saveUserPreferences(preferences) {
  try {
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
  } catch (err) {
    console.warn('Could not save BoilIt preferences to localStorage:', err);
  }
}

export function createInitialJourney(dateStr = getTodayDateString()) {
  return {
    date: dateStr,
    meals: {
      breakfast: null,
      lunch: null,
      dinner: null,
    },
    lastUpdated: new Date().toISOString(),
  };
}

export function loadDailyJourney(dateStr = getTodayDateString()) {
  try {
    const raw = localStorage.getItem(`${JOURNEY_KEY_PREFIX}${dateStr}`);
    if (!raw) return createInitialJourney(dateStr);
    const parsed = JSON.parse(raw);
    return {
      ...createInitialJourney(dateStr),
      ...parsed,
      date: dateStr,
    };
  } catch (err) {
    console.warn(`Could not load BoilIt journey for ${dateStr}:`, err);
    return createInitialJourney(dateStr);
  }
}

export function saveDailyJourney(dateStr, journeyData) {
  try {
    const dataToSave = {
      ...journeyData,
      date: dateStr,
      lastUpdated: new Date().toISOString(),
    };
    localStorage.setItem(`${JOURNEY_KEY_PREFIX}${dateStr}`, JSON.stringify(dataToSave));
  } catch (err) {
    console.warn(`Could not save BoilIt journey for ${dateStr}:`, err);
  }
}

export function clearDailyJourney(dateStr = getTodayDateString()) {
  try {
    localStorage.removeItem(`${JOURNEY_KEY_PREFIX}${dateStr}`);
  } catch (err) {
    console.warn(`Could not clear BoilIt journey for ${dateStr}:`, err);
  }
}