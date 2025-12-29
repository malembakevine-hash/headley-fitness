
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { UserProfile } from '../types';

interface Props {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
}

const PlanPage: React.FC<Props> = ({ profile, setProfile }) => {
  const [saveStatus, setSaveStatus] = useState<string | null>(null);
  const location = useLocation();
  
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  const monthName = new Intl.DateTimeFormat('fr-FR', { month: 'long' }).format(now);
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const startingDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

  const toggleDay = (day: number) => {
    const updatedDays = profile.workoutDays.includes(day)
      ? profile.workoutDays.filter(d => d !== day)
      : [...profile.workoutDays, day];
    
    setProfile(prev => ({ ...prev, workoutDays: updatedDays }));
  };

  const handleSavePlan = () => {
    setSaveStatus("Enregistrement...");
    setTimeout(() => {
      setSaveStatus("Agenda sauvegardé !");
      setTimeout(() => setSaveStatus(null), 3000);
    }, 800);
  };

  const navLinks = [
    { to: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
    { to: '/plan', icon: 'calendar_today', label: 'Plan' },
    { to: '/exercises', icon: 'fitness_center', label: 'Exercices' },
    { to: '/profile', icon: 'person', label: 'Profil' }
  ];

  return (
    <div className="flex h-screen w-full bg-background-dark overflow-hidden flex-col md:flex-row">
      <aside className="hidden md:flex flex-col w-64 h-full border-r border-surface-highlight bg-[#111813]">
        <div className="p-6 flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary to-emerald-600 flex items-center justify-center text-black font-bold text-lg">H</div>
          <h1 className="text-xl font-bold text-white">Headley</h1>
        </div>
        <nav className="flex flex-col gap-2 px-4 mt-4">
          {navLinks.map(link => (
            <Link key={link.to} to={link.to} className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${location.pathname === link.to ? 'bg-surface-highlight text-white' : 'text-text-secondary hover:text-white hover:bg-surface-highlight/50'}`}>
              <span className={`material-symbols-outlined ${location.pathname === link.to ? 'text-primary' : ''}`}>{link.icon}</span>
              <span className="text-sm font-medium">{link.label}</span>
            </Link>
          ))}
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto p-4 md:p-10 pb-24 md:pb-10">
        <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Mon Agenda Fitness</h2>
            <p className="text-text-secondary text-sm md:text-base">Planifiez vos séances pour <span className="text-white capitalize font-bold">{monthName} {currentYear}</span>.</p>
          </div>
          <div className="flex items-center gap-4">
            {saveStatus && <span className="text-primary font-bold animate-pulse text-xs">{saveStatus}</span>}
            <button 
              onClick={handleSavePlan}
              className="bg-primary text-background-dark px-6 py-3 rounded-xl font-black uppercase text-xs tracking-widest shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
            >
              ENREGISTRER
            </button>
          </div>
        </header>

        <div className="bg-surface-dark border border-surface-highlight rounded-3xl p-4 md:p-8 max-w-4xl shadow-2xl">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl md:text-2xl font-bold text-white flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">calendar_month</span>
              <span className="capitalize">{monthName}</span>
            </h3>
            <div className="flex gap-2">
              <div className="size-4 rounded bg-primary"></div>
              <div className="size-4 rounded bg-surface-highlight border border-white/10"></div>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 md:gap-4 mb-8">
            {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(day => (
              <div key={day} className="text-center text-text-secondary text-[10px] font-black uppercase py-2">{day}</div>
            ))}
            {Array.from({ length: startingDay }).map((_, i) => <div key={`empty-${i}`} className="aspect-square"></div>)}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
              const isWorkout = profile.workoutDays.includes(day);
              const isToday = now.getDate() === day;
              return (
                <button
                  key={day}
                  onClick={() => toggleDay(day)}
                  className={`relative aspect-square rounded-lg md:rounded-xl border flex items-center justify-center font-bold text-sm md:text-lg transition-all ${
                    isWorkout 
                    ? 'bg-primary border-primary text-background-dark shadow-[0_0_15px_rgba(19,236,91,0.2)]' 
                    : 'bg-background-dark border-surface-highlight text-gray-500 hover:border-gray-400'
                  } ${isToday ? 'ring-2 ring-white ring-offset-2 ring-offset-surface-dark' : ''}`}
                >
                  {day}
                  {isToday && <div className="absolute top-1 right-1 size-1.5 md:size-2 bg-white rounded-full"></div>}
                </button>
              );
            })}
          </div>

          <div className="bg-background-dark/50 border border-primary/20 rounded-2xl p-6">
            <h4 className="text-primary font-bold text-sm flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-sm">auto_awesome</span>
              Analyse de l'agenda
            </h4>
            <p className="text-sm text-gray-300">
              Vous avez planifié <span className="text-primary font-bold">{profile.workoutDays.length} jours</span> d'entraînement ce mois-ci. 
              Votre rythme est <span className="text-primary">{(profile.workoutDays.length / (daysInMonth/7)).toFixed(1)}</span> séances/semaine.
            </p>
          </div>
        </div>
      </main>

      {/* Mobile Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#111813]/95 backdrop-blur-xl border-t border-surface-highlight flex justify-between items-center px-6 py-3 z-[60] pb-safe">
        {navLinks.map(link => (
          <Link key={link.to} to={link.to} className={`flex flex-col items-center gap-1 transition-all ${location.pathname === link.to ? 'text-primary' : 'text-gray-500'}`}>
            <span className={`material-symbols-outlined text-2xl ${location.pathname === link.to ? 'fill-current' : ''}`}>{link.icon}</span>
            <span className="text-[10px] font-black uppercase tracking-tighter">{link.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default PlanPage;
