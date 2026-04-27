import {
  doc, getDoc, setDoc, deleteDoc,
  collection, addDoc, query, where, orderBy,
  onSnapshot, serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase/config';

const todayStr = () => new Date().toISOString().split('T')[0];

// ─── User Profile ────────────────────────────────────────────
export const saveProfile = (uid, data) =>
  setDoc(doc(db, 'users', uid), { ...data, updatedAt: serverTimestamp() }, { merge: true });

export const getProfile = async (uid) => {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? snap.data() : null;
};

// ─── Meals ───────────────────────────────────────────────────
export const logMeal = (uid, meal) =>
  addDoc(collection(db, 'users', uid, 'meals'), {
    ...meal,
    date: todayStr(),
    loggedAt: serverTimestamp(),
  });

export const deleteMeal = (uid, mealId) =>
  deleteDoc(doc(db, 'users', uid, 'meals', mealId));

/** Returns unsubscribe fn. Calls callback with meals array on every change. */
export const subscribeTodaysMeals = (uid, callback) => {
  const q = query(
    collection(db, 'users', uid, 'meals'),
    where('date', '==', todayStr()),
    orderBy('loggedAt', 'asc'),
  );
  return onSnapshot(q, (snap) =>
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
  );
};

// ─── Habits ──────────────────────────────────────────────────
export const DEFAULT_HABITS = [
  { id: 'water',       label: 'Drink 8 glasses of water',  icon: '💧' },
  { id: 'veggies',     label: 'Eat 5 servings of veggies', icon: '🥦' },
  { id: 'log_meals',   label: 'Log all meals',             icon: '📝' },
  { id: 'no_sugar',    label: 'No sugary drinks',          icon: '🚫' },
  { id: 'calorie_goal',label: 'Stay within calorie goal',  icon: '🎯' },
];

export const getHabits = async (uid) => {
  const snap = await getDoc(doc(db, 'users', uid, 'meta', 'habits'));
  return snap.exists() ? snap.data().habits : DEFAULT_HABITS;
};

export const saveHabits = (uid, habits) =>
  setDoc(doc(db, 'users', uid, 'meta', 'habits'), { habits });

export const subscribeHabitLog = (uid, callback) => {
  const ref = doc(db, 'users', uid, 'habitLogs', todayStr());
  return onSnapshot(ref, (snap) => callback(snap.exists() ? snap.data() : {}));
};

export const toggleHabit = (uid, habitId, done) =>
  setDoc(
    doc(db, 'users', uid, 'habitLogs', todayStr()),
    { [habitId]: done, updatedAt: serverTimestamp() },
    { merge: true },
  );

export const getStreak = async (uid) => {
  let streak = 0;
  for (let i = 1; i <= 30; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const date = d.toISOString().split('T')[0];
    const snap = await getDoc(doc(db, 'users', uid, 'habitLogs', date));
    if (snap.exists()) {
      const data = snap.data();
      const completed = Object.entries(data).some(([k, v]) => k !== 'updatedAt' && v === true);
      if (completed) streak++;
      else break;
    } else break;
  }
  return streak;
};
