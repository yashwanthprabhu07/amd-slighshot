import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const getModel = (systemInstruction) => {
  if (!API_KEY) throw new Error('Gemini API key not configured. Add VITE_GEMINI_API_KEY to .env');
  const genAI = new GoogleGenerativeAI(API_KEY);
  return genAI.getGenerativeModel({
    model: 'gemini-1.5-flash',
    ...(systemInstruction ? { systemInstruction } : {}),
  });
};

/** Convert a browser File to {data, mimeType} for Gemini inline data */
export const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve({ data: reader.result.split(',')[1], mimeType: file.type });
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

/**
 * Analyze a food photo. Returns { name, kcal, protein, carbs, fat, servingSize, confidence }
 */
export async function analyzeFoodImage(file) {
  const { data, mimeType } = await fileToBase64(file);
  const model = getModel();
  const prompt = `Analyze this food image. Return ONLY a JSON object, no markdown:
{"name":"dish name","kcal":000,"protein":00,"carbs":00,"fat":00,"servingSize":"description","confidence":"high|medium|low"}
Estimate totals for the entire portion visible. All numbers are integers.`;

  const result = await model.generateContent([{ inlineData: { data, mimeType } }, prompt]);
  const text = result.response.text().trim();
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) throw new Error('Could not parse food data from image');
  return JSON.parse(match[0]);
}

/**
 * Send a chat message with full user context.
 * @param {string} userMessage
 * @param {{ name, calorieGoal, goal, weight }} profile
 * @param {Array}  todaysMeals - array of meal objects
 * @param {Array}  history     - [{role:'user'|'model', parts:[{text}]}]
 */
export async function sendChatMessage(userMessage, profile, todaysMeals, history = []) {
  const totalKcal    = todaysMeals.reduce((s, m) => s + (m.kcal    || 0), 0);
  const totalProtein = todaysMeals.reduce((s, m) => s + (m.protein || 0), 0);
  const totalCarbs   = todaysMeals.reduce((s, m) => s + (m.carbs   || 0), 0);
  const totalFat     = todaysMeals.reduce((s, m) => s + (m.fat     || 0), 0);
  const remaining    = (profile?.calorieGoal || 2000) - totalKcal;
  const goalText     = profile?.goal === 'lose' ? 'Lose weight' : profile?.goal === 'gain' ? 'Gain muscle' : 'Maintain weight';

  const systemInstruction = `You are NutriAI Coach, a friendly AI nutrition assistant powered by Google Gemini.

USER PROFILE:
- Name: ${profile?.name || 'User'}
- Goal: ${goalText} | Daily target: ${profile?.calorieGoal || 2000} kcal
- Weight: ${profile?.weight || '?'}kg | Height: ${profile?.height || '?'}cm

TODAY'S NUTRITION:
- Consumed: ${totalKcal} kcal (${remaining} kcal remaining)
- Protein: ${totalProtein}g | Carbs: ${totalCarbs}g | Fat: ${totalFat}g
- Meals: ${todaysMeals.length > 0 ? todaysMeals.map((m) => m.name).join(', ') : 'None logged yet'}

Be warm, concise (2-3 sentences), use 1-2 emojis, personalise every response with the user's real data.`;

  const model = getModel(systemInstruction);
  const chat  = model.startChat({ history });
  const result = await chat.sendMessage(userMessage);
  return result.response.text();
}
