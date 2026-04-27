import { FireIcon } from '@heroicons/react/24/solid';

export default function Navbar() {
  return (
    <header className="bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-md font-lexend text-slate-900 dark:text-slate-100 flex justify-between items-center w-full px-5 h-16 z-50 sticky top-0">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container">
          <img 
            className="w-full h-full object-cover" 
            alt="User profile" 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
          />
        </div>
        <h1 className="text-xl font-bold text-green-600 dark:text-green-400 tracking-tight">NutriAI</h1>
      </div>
      <div className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-full shadow-sm">
        <FireIcon className="w-5 h-5 text-green-500" />
        <span className="font-headline-md text-sm text-on-surface">12</span>
      </div>
    </header>
  );
}
