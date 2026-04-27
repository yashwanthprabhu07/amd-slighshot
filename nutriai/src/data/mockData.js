export const meals = [
  { id: 1, name: "Oatmeal", emoji: "🥣", kcal: 320, meal: "Breakfast", logged: true },
  { id: 2, name: "Grilled Salad", emoji: "🥗", kcal: 450, meal: "Lunch", logged: true },
  { id: 3, name: "Grilled Chicken", emoji: "🍗", kcal: 335, meal: "Dinner", logged: false },
  { id: 4, name: "Brown Rice", emoji: "🍚", kcal: 215, meal: "Lunch", logged: false },
];

export const macros = [
  { label: "Protein", value: "45g", color: "bg-blue-400" },
  { label: "Carbs", value: "120g", color: "bg-orange-400" },
  { label: "Fat", value: "38g", color: "bg-yellow-400" },
];

export const habits = [
  { id: 1, label: "Drink 8 glasses of water", done: true, icon: "💧" },
  { id: 2, label: "Eat 5 servings of veggies", done: true, icon: "🥦" },
  { id: 3, label: "Log all meals", done: true, icon: "📝" },
  { id: 4, label: "No sugary drinks", done: false, icon: "🚫" },
  { id: 5, label: "Eat within calorie goal", done: false, icon: "🎯" },
];

export const chatMessages = [
  { id: 1, from: "ai", text: "Hi Raj! 👋 I've analyzed your meals today. You've had 1,240 kcal so far. You're a bit low on protein. Want some high-protein dinner ideas?" },
  { id: 2, from: "user", text: "Yes! Give me some quick options." },
  { id: 3, from: "ai", text: "Great choices for tonight:\n🍗 Grilled chicken breast (35g protein)\n🥚 Egg and spinach stir-fry (28g protein)\n🐟 Baked salmon with quinoa (42g protein)\nWant me to log any of these for you?" },
];

export const calorieData = { current: 1240, goal: 2000 };
export const waterData = { current: 6, goal: 8 };
export const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
