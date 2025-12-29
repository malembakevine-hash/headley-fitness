
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { UserProfile, Exercise } from '../types';

interface Props {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
}

const allExercises: Exercise[] = [
  { 
    name: 'Pompes Classiques', 
    category: 'Haut', 
    icon: 'vertical_align_top', 
    desc: 'Renforcement pectoral et triceps.', 
    img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    name: 'Squats Gobelets', 
    category: 'Bas', 
    icon: 'fitness_center', 
    desc: 'Travail des quadriceps et fessiers.', 
    img: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    name: 'Burpees Explosifs', 
    category: 'Cardio', 
    icon: 'bolt', 
    desc: 'Brûleur de graisses corps complet intense.', 
    img: 'https://images.unsplash.com/photo-1599058917233-35836ed21d03?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    name: 'Étirement du Cobra', 
    category: 'Mobilité', 
    icon: 'self_improvement', 
    desc: 'Ouverture de la poitrine et dos.', 
    img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    name: 'Développé Militaire', 
    category: 'Haut', 
    icon: 'fitness_center', 
    desc: 'Force des épaules et stabilité.', 
    img: 'https://images.unsplash.com/photo-1532384748853-8f54a8f476e2?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    name: 'Fentes Marchées', 
    category: 'Bas', 
    icon: 'directions_walk', 
    desc: 'Équilibre et renforcement des jambes.', 
    img: 'https://images.unsplash.com/photo-1434682881908-b43d0467b798?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    name: 'Mountain Climbers', 
    category: 'Cardio', 
    icon: 'local_fire_department', 
    desc: 'Cardio intense et gainage abdominal.', 
    img: 'https://images.unsplash.com/photo-1434608519344-49d77a699e1d?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    name: 'Planche Gainage', 
    category: 'Haut', 
    icon: 'layers', 
    desc: 'Stabilité abdominale et gainage profond.', 
    img: 'https://images.unsplash.com/photo-1566241134883-13eb2393a3cc?auto=format&fit=crop&q=80&w=800' 
  },
];

const ExercisesPage: React.FC<Props> = ({ profile, setProfile }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [filter, setFilter] = useState<string>('Tout');

  const categories = ['Tout', 'Haut', 'Bas', 'Cardio', 'Mobilité'];
  const filteredExercises = filter === 'Tout' ? allExercises : allExercises.filter(e => e.category === filter);

  const toggleExercise = (ex: Exercise) => {
    const isAlreadyIn = profile.customRoutine.some(e => e.name === ex.name);
    const updatedRoutine = isAlreadyIn
      ? profile.customRoutine.filter(e => e.name !== ex.name)
      : [...profile.customRoutine, ex];
    
    setProfile(prev => ({ ...prev, customRoutine: updatedRoutine }));
  };

  const navLinks = [
    { to: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
    { to: '/plan', icon: 'calendar_today', label: 'Plan' },
    { to: '/exercises', icon: 'fitness_center', label: 'Exercices' },
    { to: '/profile', icon: 'person', label: 'Profil' }
  ];

  return (
    <div className="flex h-screen w-full bg-background-dark overflow-hidden flex-col md:flex-row font-body">
      {/* Mobile Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#08100a]/95 backdrop-blur-3xl border-t border-white/5 flex justify-between items-center px-10 py-5 z-50 pb-safe font-display">
        {navLinks.map(link => (
          <Link key={link.to} to={link.to} className={`flex flex-col items-center gap-1 transition-all duration-300 ${location.pathname === link.to ? 'text-primary' : 'text-gray-600'}`}>
            <span className="material-symbols-outlined text-2xl">{link.icon}</span>
            <span className="text-[9px] font-black uppercase tracking-widest">{link.label}</span>
          </Link>
        ))}
      </nav>

      <aside className="hidden md:flex flex-col w-72 h-full border-r border-white/5 bg-[#08100a]">
        <div className="p-10 flex items-center gap-4">
          <div className="h-12 w-12 rounded-[1.2rem] bg-gradient-to-tr from-primary to-emerald-600 flex items-center justify-center text-black font-black text-2xl italic font-display shadow-lg shadow-primary/20">H</div>
          <h1 className="text-2xl font-black text-white italic tracking-tighter uppercase font-display">Headley</h1>
        </div>
        <nav className="flex flex-col gap-5 px-8 mt-12 font-display">
          {navLinks.map(link => (
            <Link key={link.to} to={link.to} className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 ${location.pathname === link.to ? 'bg-primary text-background-dark shadow-2xl shadow-primary/20 scale-105' : 'text-text-secondary hover:text-white hover:bg-white/5'}`}>
              <span className="material-symbols-outlined text-2xl">{link.icon}</span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">{link.label}</span>
            </Link>
          ))}
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto p-8 md:p-16 pb-44 md:pb-16 flex flex-col lg:flex-row gap-16">
        <div className="flex-1">
          <header className="mb-20">
            <h2 className="text-6xl md:text-9xl font-black text-white italic tracking-tighter uppercase font-display leading-none">Bibliothèque</h2>
            <p className="text-text-secondary text-xl font-medium mt-8 uppercase tracking-[0.2em] font-display">PROPULSÉ PAR <span className="text-primary italic">IA ÉLITE.</span></p>
          </header>

          <div className="flex gap-4 overflow-x-auto no-scrollbar mb-20 pb-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-12 py-5 rounded-[1.5rem] font-black text-[11px] uppercase tracking-[0.2em] transition-all duration-300 border-2 font-display ${
                  filter === cat 
                  ? 'bg-primary border-primary text-background-dark shadow-xl shadow-primary/20 scale-105' 
                  : 'bg-surface-dark border-white/10 text-white hover:border-primary/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            {filteredExercises.map((ex, i) => {
              const isSelected = profile.customRoutine.some(e => e.name === ex.name);
              return (
                <div key={i} className={`group relative overflow-hidden rounded-[3.5rem] border-2 transition-all duration-700 ${isSelected ? 'border-primary bg-primary/5 shadow-2xl scale-[1.02]' : 'border-white/5 bg-surface-dark hover:border-primary/30'}`}>
                  <div className="aspect-[16/12] overflow-hidden relative">
                    <img src={ex.img} className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-[3s] group-hover:scale-110" alt={ex.name} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                    <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                       <div className="flex flex-col gap-3">
                          <span className="text-[10px] font-black text-primary bg-primary/10 w-fit px-4 py-1.5 rounded-full uppercase tracking-[0.3em] backdrop-blur-3xl font-display">{ex.category}</span>
                          <h4 className="text-white font-black text-3xl uppercase italic leading-none font-display">{ex.name}</h4>
                       </div>
                       <button 
                        onClick={() => toggleExercise(ex)}
                        className={`size-16 rounded-[1.8rem] flex items-center justify-center transition-all duration-500 shadow-2xl ${isSelected ? 'bg-primary text-background-dark scale-110' : 'bg-white/10 backdrop-blur-3xl text-white border border-white/20 hover:bg-primary hover:text-background-dark'}`}
                      >
                        <span className="material-symbols-outlined text-4xl font-black">{isSelected ? 'check' : 'add'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <aside className="w-full lg:w-[500px] flex flex-col gap-12">
          <div className="bg-surface-dark border border-white/5 rounded-[4.5rem] p-14 shadow-2xl sticky top-16">
            <div className="flex items-center justify-between mb-14">
              <h3 className="font-black text-white uppercase italic tracking-widest flex items-center gap-5 font-display text-2xl"><span className="material-symbols-outlined text-primary text-5xl">playlist_add_check</span>Routine</h3>
              <span className="bg-primary text-background-dark text-sm font-black px-6 py-2.5 rounded-full uppercase italic shadow-xl shadow-primary/20 font-display">{profile.customRoutine.length}</span>
            </div>
            
            <div className="space-y-6 mb-14 max-h-[500px] overflow-y-auto no-scrollbar">
              {profile.customRoutine.length === 0 ? (
                <div className="text-center py-28 bg-background-dark/40 rounded-[4rem] border-4 border-dashed border-white/10">
                   <span className="material-symbols-outlined text-7xl text-gray-800 mb-8">fitness_center</span>
                   <p className="text-[11px] text-gray-600 uppercase font-black tracking-[0.4em] italic font-display">Agenda Vide</p>
                </div>
              ) : (
                profile.customRoutine.map((ex, i) => (
                  <div key={i} className="flex items-center justify-between p-6 rounded-[2.5rem] bg-background-dark border border-white/5 group hover:border-primary/50 transition-all duration-500">
                    <div className="flex items-center gap-6">
                       <img src={ex.img} className="size-20 rounded-[1.5rem] object-cover" alt={ex.name} />
                       <span className="text-base font-black text-white uppercase italic truncate w-40 font-display">{ex.name}</span>
                    </div>
                    <button onClick={() => toggleExercise(ex)} className="text-gray-600 hover:text-red-500 transition-colors p-2">
                      <span className="material-symbols-outlined text-3xl">delete</span>
                    </button>
                  </div>
                ))
              )}
            </div>

            {profile.customRoutine.length > 0 && (
              <button 
                onClick={() => navigate('/dashboard')}
                className="w-full py-10 rounded-[2.5rem] bg-primary text-background-dark font-black text-xl uppercase italic tracking-[0.3em] shadow-2xl shadow-primary/40 transition-all hover:scale-[1.03] active:scale-95 font-display"
              >
                LANCER LA SÉANCE
              </button>
            )}
          </div>
        </aside>
      </main>
    </div>
  );
};

export default ExercisesPage;
