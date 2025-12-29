
import React from 'react';
import { Link } from 'react-router-dom';
import { UserProfile } from '../types';

interface Props {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
}

const levels: { id: UserProfile['level'], title: string, desc: string, icon: string, img: string }[] = [
  { id: 'beginner', title: 'Débutant', desc: "0-6 mois d'expérience. Je commence tout juste.", icon: 'spa', img: 'https://picsum.photos/400/300?beginner' },
  { id: 'intermediate', title: 'Intermédiaire', desc: "6 mois - 2 ans. Je m'entraîne régulièrement.", icon: 'fitness_center', img: 'https://picsum.photos/400/300?athlete' },
  { id: 'advanced', title: 'Avancé', desc: "2 ans et plus. Je suis un athlète passionné.", icon: 'bolt', img: 'https://picsum.photos/400/300?pro' },
];

const SelectLevel: React.FC<Props> = ({ profile, setProfile }) => {
  return (
    <div className="bg-background-dark min-h-screen flex flex-col">
      <header className="flex items-center justify-between border-b border-surface-highlight px-6 lg:px-10 py-4 bg-background-dark">
        <Link to="/" className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary text-3xl">fitness_center</span>
          <h2 className="text-white text-xl font-bold tracking-tight">Headley</h2>
        </Link>
      </header>
      <main className="flex flex-col flex-1 items-center justify-start py-8 px-4 sm:px-6 md:px-12 lg:px-20">
        <div className="w-full max-w-[800px] flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <div className="flex gap-6 justify-between items-end">
              <p className="text-white text-sm font-semibold uppercase tracking-wider">Onboarding</p>
              <p className="text-text-secondary text-sm font-medium">Étape 3 sur 5</p>
            </div>
            <div className="w-full h-2 rounded-full bg-surface-dark overflow-hidden">
              <div className="h-full rounded-full bg-primary shadow-[0_0_10px_rgba(19,236,91,0.5)]" style={{width: "60%"}}></div>
            </div>
          </div>
          <div className="flex flex-col gap-4 text-center md:text-left mt-4">
            <h1 className="text-white text-3xl md:text-5xl font-bold leading-tight">
              Quel est votre <span className="text-primary">niveau actuel</span> ?
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl">
              Headley utilise ceci pour calibrer vos premiers entraînements. L'intensité s'adaptera au fur et à mesure.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {levels.map(l => (
              <label key={l.id} className="group relative flex flex-col gap-4 p-5 rounded-xl border-2 border-transparent bg-surface-dark cursor-pointer transition-all duration-300 hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-[#1a2e22]">
                <input 
                  className="peer sr-only" 
                  name="fitness_level" 
                  type="radio" 
                  checked={profile.level === l.id}
                  onChange={() => setProfile(p => ({ ...p, level: l.id }))}
                />
                <div className="absolute top-4 right-4 text-primary opacity-0 peer-checked:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined text-2xl">check_circle</span>
                </div>
                <div className="w-full aspect-[4/3] rounded-lg bg-surface-highlight overflow-hidden relative">
                  <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" style={{backgroundImage: `url('${l.img}')`}}></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-5xl">{l.icon}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-white text-xl font-bold group-hover:text-primary transition-colors">{l.title}</h3>
                  <p className="text-text-secondary text-sm leading-normal">{l.desc}</p>
                </div>
              </label>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-6 border-t border-surface-highlight">
            <Link to="/onboarding/goal" className="w-full sm:w-auto flex items-center justify-center h-12 px-8 rounded-lg text-text-secondary font-bold hover:text-white transition-colors">
              Retour
            </Link>
            <Link to="/onboarding/rhythm" className="w-full sm:w-auto flex items-center justify-center gap-2 h-12 px-10 rounded-lg bg-primary hover:bg-[#0fd650] text-background-dark font-bold shadow-[0_4px_14px_rgba(19,236,91,0.4)] transition-all">
              <span>Étape suivante</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SelectLevel;
