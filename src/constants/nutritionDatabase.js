/**
 * BoilIt Nutrition Database (CS 19300)
 * 
 * Purdue's HFS menu XML lists food items and allergens, but does not provide
 * calorie or macronutrient figures. This table maps common Wiley items
 * to estimated portion calories and macros.
 */

export const NUTRITION_DATABASE = {
  // === BREAKFAST ITEMS ===
  "Make Your Own Breakfast Skillet": { calories: 480, protein: 26, carbs: 32, fat: 28 },
  "Scrambled Eggs": { calories: 180, protein: 14, carbs: 2, fat: 12 },
  "Smokey Links": { calories: 220, protein: 10, carbs: 3, fat: 18 },
  "Cheddar Jalapeno Potato Nugget": { calories: 190, protein: 3, carbs: 24, fat: 10 },
  "English Muffin": { calories: 140, protein: 5, carbs: 26, fat: 1 },
  "Sliced Smoked Ham": { calories: 130, protein: 18, carbs: 2, fat: 5 },
  "Fried Egg Patty with Black Pepper": { calories: 110, protein: 7, carbs: 1, fat: 9 },
  "American Cheese": { calories: 70, protein: 4, carbs: 1, fat: 6 },
  "Oatmeal": { calories: 160, protein: 6, carbs: 28, fat: 3 },
  "Hard Cooked Eggs": { calories: 75, protein: 6, carbs: 1, fat: 5 },
  "Chamoy Sauce": { calories: 25, protein: 0, carbs: 6, fat: 0 },
  "Mandarin Oranges": { calories: 60, protein: 1, carbs: 15, fat: 0 },
  "Assorted Donuts": { calories: 260, protein: 3, carbs: 34, fat: 13 },
  "Pumpkin Bread": { calories: 210, protein: 3, carbs: 36, fat: 7 },
  "Margarine Cup": { calories: 70, protein: 0, carbs: 0, fat: 8 },
  "GF White Bread": { calories: 120, protein: 2, carbs: 23, fat: 2 },
  "Udi's Plain GF Bagel": { calories: 240, protein: 5, carbs: 48, fat: 4 },
  "GF Blueberry Muffin": { calories: 250, protein: 3, carbs: 38, fat: 10 },

  // === LUNCH ITEMS ===
  "Beef Birria": { calories: 340, protein: 32, carbs: 6, fat: 20 },
  "Rachel's Refried Beans": { calories: 160, protein: 8, carbs: 24, fat: 4 },
  "5\" Flour Tortilla": { calories: 110, protein: 3, carbs: 20, fat: 2.5 },
  "6\" Yellow Corn Tortilla": { calories: 70, protein: 2, carbs: 14, fat: 1 },
  "La Fonda Station": { calories: 280, protein: 16, carbs: 26, fat: 12 },
  "Queso Cheese Dip": { calories: 130, protein: 5, carbs: 4, fat: 11 },
  "Garlic Herb Chicken Strip": { calories: 280, protein: 28, carbs: 8, fat: 14 },
  "Sizzling Pasta": { calories: 320, protein: 10, carbs: 54, fat: 7 },
  "Chicken Piccata": { calories: 360, protein: 34, carbs: 12, fat: 18 },
  "Roasted Grape Tomatoes": { calories: 45, protein: 1, carbs: 8, fat: 1.5 },
  "Roasted Broccoli": { calories: 55, protein: 3, carbs: 8, fat: 2 },
  "Pepperoni Sausage Pizza": { calories: 390, protein: 18, carbs: 42, fat: 17 },
  "Salad Bar": { calories: 120, protein: 4, carbs: 14, fat: 6 },
  "Garlic Sesame Tofu": { calories: 210, protein: 16, carbs: 12, fat: 11 },
  "Long Grain Rice": { calories: 180, protein: 4, carbs: 38, fat: 1 },
  "Double Chocolate Chip Cookie": { calories: 220, protein: 3, carbs: 30, fat: 11 },
  "Coconut Cream Pie": { calories: 340, protein: 4, carbs: 42, fat: 18 },
  "Chocolate Cake with Buttercream frosting": { calories: 380, protein: 4, carbs: 52, fat: 18 },
  "Fried Cheese Ravioli": { calories: 310, protein: 14, carbs: 34, fat: 13 },
  "Marinara Sauce": { calories: 60, protein: 2, carbs: 10, fat: 1.5 },
  "Italian Ice": { calories: 100, protein: 0, carbs: 25, fat: 0 },
  "GF Hamburger Bun": { calories: 160, protein: 3, carbs: 32, fat: 3 },
  "Vegetarian Burger": { calories: 230, protein: 18, carbs: 22, fat: 8 },
  "Vegan Shredded Mozzarella Cheese": { calories: 80, protein: 1, carbs: 7, fat: 6 },
  "GF Double Chocolate Muffin": { calories: 260, protein: 3, carbs: 40, fat: 11 },
  "Homefree Chocolate Chip Brownie": { calories: 170, protein: 2, carbs: 26, fat: 7 },
  "Homefree Chocolate Chip Cookie": { calories: 140, protein: 2, carbs: 20, fat: 6 },

  // === DINNER ITEMS ===
  "Fish Salmon Fillet": { calories: 320, protein: 34, carbs: 0, fat: 19 },
  "Lemon Wedges": { calories: 5, protein: 0, carbs: 2, fat: 0 },
  "Cruz's Macaroni Salad": { calories: 240, protein: 5, carbs: 30, fat: 12 },
  "Antipasto Salad": { calories: 210, protein: 9, carbs: 10, fat: 15 },
  "Hard Salami": { calories: 160, protein: 8, carbs: 1, fat: 13 },
  "Sliced Pepperoni": { calories: 140, protein: 6, carbs: 1, fat: 12 },
  "Kalamata Pitted Olives": { calories: 80, protein: 1, carbs: 3, fat: 8 },
  "Fresh Mozzarella Slices": { calories: 140, protein: 10, carbs: 2, fat: 11 },
  "Mild Cheddar Cheese Cube": { calories: 110, protein: 7, carbs: 1, fat: 9 },
  "Monterey Jack Cheese Cubes": { calories: 105, protein: 7, carbs: 1, fat: 9 },
  "Pepper Jack Cheese Cube": { calories: 105, protein: 7, carbs: 1, fat: 9 },
  "Candied Pecans": { calories: 190, protein: 2, carbs: 16, fat: 15 },
  "Roasted Walnuts": { calories: 185, protein: 4, carbs: 4, fat: 18 },
  "Grape Tomatoes": { calories: 25, protein: 1, carbs: 5, fat: 0 },
  "Cucumber": { calories: 15, protein: 1, carbs: 3, fat: 0 },
  "Dried Apricots": { calories: 90, protein: 1, carbs: 22, fat: 0 },
  "Beverage Horchata (Cinnamon Rice Water)": { calories: 140, protein: 2, carbs: 30, fat: 2 },
  "Creamy Garden Pasta": { calories: 340, protein: 12, carbs: 48, fat: 11 },
  "Sweet Yeasty Rolls": { calories: 130, protein: 4, carbs: 24, fat: 2.5 },
  "Kings Hawaiian Bread Roll": { calories: 120, protein: 3, carbs: 20, fat: 3 },
  "Whipped Butter": { calories: 70, protein: 0, carbs: 0, fat: 8 },
  "Honey Butter": { calories: 80, protein: 0, carbs: 5, fat: 7 },
  "Whipped Margarine": { calories: 65, protein: 0, carbs: 0, fat: 7 },
  "Mexican Hot Chocolate": { calories: 180, protein: 6, carbs: 26, fat: 6 },
  "Halal Roast Turkey Breast": { calories: 240, protein: 38, carbs: 2, fat: 8 },
  "Carved Ham": { calories: 220, protein: 26, carbs: 4, fat: 11 },
  "Pineapple Glaze": { calories: 45, protein: 0, carbs: 11, fat: 0 },
  "Cranberry and Orange Chutney": { calories: 60, protein: 0, carbs: 15, fat: 0 },
  "Loaded Whipped Potatoes": { calories: 230, protein: 5, carbs: 28, fat: 12 },
  "Chicken Gravy with Sage": { calories: 40, protein: 2, carbs: 4, fat: 2 },
  "Flame Roasted Sweet Potatoes": { calories: 140, protein: 2, carbs: 32, fat: 1 },
  "Garlic Roasted Green Beans": { calories: 50, protein: 2, carbs: 7, fat: 2 },
  "Corn": { calories: 90, protein: 3, carbs: 19, fat: 1 },
  "Fresh Apple Cider": { calories: 110, protein: 0, carbs: 28, fat: 0 },
  "Pumpkin Pie Bar": { calories: 280, protein: 4, carbs: 38, fat: 13 },
  "Apple Galette": { calories: 290, protein: 3, carbs: 42, fat: 12 },
  "Caramel Pecan Bar": { calories: 310, protein: 4, carbs: 40, fat: 16 },
  "Whipped Topping": { calories: 45, protein: 0, carbs: 3, fat: 3.5 },
  "Tossed Vegetable Salad": { calories: 40, protein: 2, carbs: 8, fat: 0.5 },
  "Cranberry Waldorf Nut Salad": { calories: 160, protein: 3, carbs: 22, fat: 8 },
  "Ranch Dressing": { calories: 130, protein: 1, carbs: 2, fat: 14 },
  "Lite Ranch Dressing": { calories: 70, protein: 1, carbs: 3, fat: 6 },
  "Catalina Dressing": { calories: 90, protein: 0, carbs: 9, fat: 6 },
  "Fat Free Italian Dressing": { calories: 20, protein: 0, carbs: 4, fat: 0 },
  "5 Grain Roll": { calories: 140, protein: 5, carbs: 26, fat: 2 },
  "White Grapes": { calories: 60, protein: 1, carbs: 15, fat: 0 },
  "Red Grapes": { calories: 60, protein: 1, carbs: 15, fat: 0 },
  "Black Grapes": { calories: 60, protein: 1, carbs: 15, fat: 0 },
  "Asian Pear": { calories: 70, protein: 1, carbs: 18, fat: 0 },
  "Clementine": { calories: 40, protein: 1, carbs: 10, fat: 0 },
  "Blood Oranges": { calories: 50, protein: 1, carbs: 12, fat: 0 },
  "Fuji Apple": { calories: 80, protein: 0, carbs: 22, fat: 0 },
  "Honeycrisp Apple": { calories: 80, protein: 0, carbs: 22, fat: 0 },
  "Fresh Pomegranate": { calories: 85, protein: 1, carbs: 19, fat: 1 },
  "Pumpkin Ice Cream": { calories: 220, protein: 4, carbs: 26, fat: 11 }
};

/**
 * Returns estimated calories and macros for an item name.
 * If not found, returns an average dining court portion estimate.
 */
export function getNutritionForItem(itemName) {
  const name = itemName?.trim() || "";

  if (NUTRITION_DATABASE[name]) {
    return { ...NUTRITION_DATABASE[name] };
  }

  // Case-insensitive lookup check
  const lower = name.toLowerCase();
  for (const [key, val] of Object.entries(NUTRITION_DATABASE)) {
    if (key.toLowerCase() === lower) {
      return { ...val };
    }
  }

  // Sensible default estimate for unlisted dishes: typical dining hall serving
  return { calories: 200, protein: 8, carbs: 25, fat: 7 };
}
