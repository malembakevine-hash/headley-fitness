
import React from 'react';
import { Link } from 'react-router-dom';
import { UserProfile } from '../types';

interface Props {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
}

const SelectRhythm: React.FC<Props> = ({ profile, setProfile }) => {
  return (
    <div className="bg-background-dark text-white font-display min-h-screen flex flex-col">
      <header className="flex items-center justify-between border-b border-surface-highlight px-4 md:px-10 py-4 bg-background-dark sticky top-0 z-50">
        <Link to="/" className="flex items-center gap-4 text-white">
          <span className="material-symbols-outlined text-primary text-3xl">fitness_center</span>
          <h2 className="text-lg font-bold leading-tight">Headley</h2>
        </Link>
        <button className="flex min-w-[84px] items-center justify-center rounded-lg h-10 px-4 bg-surface-dark text-white hover:bg-surface-highlight transition-colors text-sm font-bold">
          Passer
        </button>
      </header>
      <main className="flex-1 flex flex-col items-center justify-start px-4 sm:px-6 md:px-40 py-8 w-full max-w-[1200px] mx-auto">
        <div className="flex flex-col w-full max-w-[720px] flex-1 gap-8">
          <div className="flex flex-col gap-3">
            <div className="flex gap-6 justify-between items-end">
              <p className="text-text-secondary text-sm font-medium uppercase tracking-wide">Onboarding</p>
              <p className="text-white text-base font-medium">Étape 4 sur 6</p>
            </div>
            <div className="rounded-full bg-surface-dark overflow-hidden h-2">
              <div className="h-full rounded-full bg-primary" style={{width: "66%"}}></div>
            </div>
          </div>
          <div className="flex flex-col gap-4 animate-fade-in-up">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-3xl">fitness_center</span>
              <p className="text-white text-4xl md:text-5xl font-bold tracking-tight">Définissons votre rythme.</p>
            </div>
            <p className="text-text-secondary text-lg md:text-xl font-normal max-w-[90%]">
              Headley s'adapte à votre emploi du temps. Combien de jours par semaine voulez-vous vous entraîner ?
            </p>
          </div>
          <div className="bg-surface-dark rounded-2xl p-6 md:p-10 border border-surface-highlight shadow-sm">
            <div className="flex flex-col gap-10">
              <div className="flex items-baseline gap-2">
                <h1 className="text-6xl md:text-7xl font-bold tracking-tighter text-primary drop-shadow-[0_0_15px_rgba(19,236,91,0.3)]">{profile.rhythm}</h1>
                <span className="text-text-secondary text-xl font-medium">jours / semaine</span>
              </div>
              <div className="relative flex flex-col w-full gap-2">
                <input 
                  type="range" 
                  min="1" 
                  max="7" 
                  value={profile.rhythm} 
                  onChange={(e) => setProfile(p => ({ ...p, rhythm: parseInt(e.target.value) }))}
                  className="w-full h-4 bg-surface-highlight rounded-full appearance-none cursor-pointer accent-primary" 
                />
                <div className="flex justify-between w-full px-[1%] mt-2 text-text-secondary font-medium text-sm">
                  {[1, 2, 3, 4, 5, 6, 7].map(n => (
                    <span key={n} className={`w-6 text-center ${profile.rhythm === n ? 'text-primary font-bold' : ''}`}>{n}</span>
                  ))}
                </div>
              </div>
              <div className="bg-background-dark border border-surface-highlight rounded-xl p-5 flex gap-4 items-start">
                <div className="bg-primary/20 p-2 rounded-lg shrink-0">
                  <span className="material-symbols-outlined text-primary">psychology</span>
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Croissance durable</h4>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    Parfait pour instaurer une habitude durable sans s'épuiser. Vous aurez assez de temps de récupération tout en progressant régulièrement.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-6 mt-4">
            <div className="flex gap-4 w-full">
              <Link to="/onboarding/level" className="flex-1 flex items-center justify-center h-12 md:h-14 rounded-xl border border-surface-highlight text-white font-bold text-base hover:bg-surface-highlight transition-colors">
                Retour
              </Link>
              <Link to="/onboarding/result" className="flex-[2] h-12 md:h-14 rounded-xl bg-primary text-background-dark font-bold text-base hover:bg-[#10d650] shadow-[0_0_20px_rgba(19,236,91,0.2)] transition-all flex items-center justify-center gap-2">
                <span>Définir le rythme</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SelectRhythm;
