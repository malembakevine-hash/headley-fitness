
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { UserProfile } from '../types';

interface Props {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
}

const ProfilePage: React.FC<Props> = ({ profile, setProfile }) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [success, setSuccess] = useState(false);
  const location = useLocation();

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdating(true);
    setTimeout(() => {
      setIsUpdating(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1000);
  };

  const sessionsCount = profile.workoutDays.length;
  const activeStreak = sessionsCount > 5 ? 12 : (sessionsCount > 0 ? 3 : 0);

  const navLinks = [
    { to: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
    { to: '/plan', icon: 'calendar_today', label: 'Plan' },
    { to: '/exercises', icon: 'fitness_center', label: 'Exercices' },
    { to: '/profile', icon: 'person', label: 'Profil' }
  ];

  return (
    <div className="flex h-screen w-full bg-background-dark overflow-hidden flex-col md:flex-row font-body">
      <aside className="hidden md:flex flex-col w-64 h-full border-r border-surface-highlight bg-[#0d1610]">
        <div className="p-8 flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-primary to-emerald-600 flex items-center justify-center text-black font-black text-xl italic font-display">H</div>
          <h1 className="text-2xl font-black text-white italic tracking-tighter uppercase font-display">Headley</h1>
        </div>
        <nav className="flex flex-col gap-3 px-6 mt-8 font-display">
          {navLinks.map(link => (
            <Link key={link.to} to={link.to} className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all ${location.pathname === link.to ? 'bg-primary text-background-dark shadow-xl shadow-primary/20' : 'text-text-secondary hover:text-white hover:bg-surface-highlight/50'}`}>
              <span className="material-symbols-outlined">{link.icon}</span>
              <span className="text-xs font-black uppercase tracking-widest">{link.label}</span>
            </Link>
          ))}
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto p-6 md:p-12 pb-32 md:pb-12 bg-gradient-to-br from-background-dark to-surface-dark/10">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-12">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 font-display">
            <div className="flex items-center gap-8">
              <div className="relative group">
                <div className="absolute inset-0 bg-primary/20 blur-2xl group-hover:blur-3xl transition-all opacity-0 group-hover:opacity-100"></div>
                <div className="bg-cover rounded-[2.5rem] size-32 md:size-48 border-4 border-primary shadow-2xl relative z-10" style={{backgroundImage: 'url("https://i.pravatar.cc/300?u=alexmorgan")'}}></div>
                <div className="absolute bottom-2 right-2 size-8 md:size-12 bg-primary border-4 border-background-dark rounded-full flex items-center justify-center text-background-dark z-20">
                  <span className="material-symbols-outlined text-sm md:text-xl font-black">bolt</span>
                </div>
              </div>
              <div>
                <h1 className="text-4xl md:text-7xl font-black text-white italic tracking-tighter uppercase leading-[0.9] mb-4">{profile.name}</h1>
                <p className="text-text-secondary text-lg uppercase font-black tracking-[0.2em] italic">Athlète <span className="text-primary">{profile.level}</span> • Congo</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-surface-dark border border-surface-highlight rounded-3xl p-6 flex flex-col gap-1 text-center min-w-[140px] shadow-xl">
                 <span className="text-4xl font-black text-primary italic leading-none">{activeStreak}</span>
                 <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Jours de Suite</span>
              </div>
              <div className="bg-surface-dark border border-surface-highlight rounded-3xl p-6 flex flex-col gap-1 text-center min-w-[140px] shadow-xl">
                 <span className="text-4xl font-black text-white italic leading-none">{sessionsCount}</span>
                 <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Séances/Mo</span>
              </div>
            </div>
          </header>

          <form onSubmit={handleUpdate} className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-10">
              <div className="bg-surface-dark/40 border border-surface-highlight rounded-[2.5rem] p-10 space-y-8 shadow-2xl">
                <h3 className="text-xl font-black text-white uppercase italic tracking-widest flex items-center gap-3 font-display">
                  <span className="material-symbols-outlined text-primary text-3xl">badge</span>
                  Informations
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-3">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest font-display">Nom complet</label>
                    <input 
                      type="text" 
                      value={profile.name}
                      onChange={(e) => setProfile({...profile, name: e.target.value})}
                      className="bg-background-dark/50 border border-surface-highlight rounded-2xl p-5 text-white font-bold focus:ring-2 focus:ring-primary outline-none transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-3 font-display">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Objectif Principal</label>
                    <select 
                      value={profile.goal}
                      onChange={(e) => setProfile({...profile, goal: e.target.value})}
                      className="bg-background-dark/50 border border-surface-highlight rounded-2xl p-5 text-white font-bold focus:ring-2 focus:ring-primary outline-none transition-all appearance-none"
                    >
                      <option>Prise de masse</option>
                      <option>Perte de poids</option>
                      <option>Endurance</option>
                      <option>Mobilité & Santé</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-3 font-display">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Niveau d'Expertise</label>
                    <select 
                      value={profile.level}
                      onChange={(e) => setProfile({...profile, level: e.target.value as any})}
                      className="bg-background-dark/50 border border-surface-highlight rounded-2xl p-5 text-white font-bold focus:ring-2 focus:ring-primary outline-none transition-all appearance-none"
                    >
                      <option value="beginner">Débutant</option>
                      <option value="intermediate">Intermédiaire</option>
                      <option value="advanced">Avancé</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-3 font-display">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Bio / Motivation</label>
                    <textarea 
                      value={profile.bio}
                      rows={1}
                      onChange={(e) => setProfile({...profile, bio: e.target.value})}
                      className="bg-background-dark/50 border border-surface-highlight rounded-2xl p-5 text-white font-bold focus:ring-2 focus:ring-primary outline-none transition-all resize-none"
                    />
                  </div>
                </div>
                <div className="pt-6">
                  <button 
                    type="submit"
                    disabled={isUpdating}
                    className="w-full md:w-auto bg-primary text-background-dark font-black px-12 py-5 rounded-2xl hover:bg-primary-hover shadow-2xl shadow-primary/20 transition-all flex items-center justify-center gap-4 uppercase italic tracking-widest text-sm disabled:opacity-50 font-display"
                  >
                    {isUpdating ? 'Sauvegarde...' : 'Enregistrer le Profil'}
                    {!isUpdating && <span className="material-symbols-outlined">save</span>}
                  </button>
                  {success && <p className="mt-4 text-primary font-black text-center md:text-left text-xs uppercase animate-pulse font-display">Profil synchronisé !</p>}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-8 font-display">
               <div className="bg-gradient-to-br from-surface-dark to-background-dark border border-primary/20 rounded-[2.5rem] p-10 flex flex-col gap-6 shadow-2xl">
                  <h3 className="font-black text-white uppercase italic tracking-widest">Statut Élite</h3>
                  <div className="flex items-center gap-4 py-4 border-y border-white/5">
                     <span className="material-symbols-outlined text-primary text-4xl">verified</span>
                     <div>
                        <p className="text-white font-black uppercase text-sm italic">Membre Premium</p>
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Expire le 12 Jan 2025</p>
                     </div>
                  </div>
                  <button className="w-full py-4 rounded-xl bg-surface-highlight text-white text-[10px] font-black uppercase tracking-widest border border-white/5 hover:bg-white/10 transition-all">Gérer l'abonnement</button>
               </div>
            </div>
          </form>
        </div>
      </main>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0d1610]/95 backdrop-blur-2xl border-t border-surface-highlight flex justify-between items-center px-10 py-5 z-[60] pb-safe font-display">
        {navLinks.map(link => (
          <Link key={link.to} to={link.to} className={`flex flex-col items-center gap-2 transition-all ${location.pathname === link.to ? 'text-primary scale-110' : 'text-gray-500'}`}>
            <span className="material-symbols-outlined text-2xl">{link.icon}</span>
            <span className="text-[8px] font-black uppercase tracking-widest">{link.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default ProfilePage;
