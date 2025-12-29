
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserProfile, UserGoal } from '../types';

interface Props {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
}

const goals: UserGoal[] = [
  { id: 'muscle', title: 'Prise de masse', desc: 'Augmentez votre force et votre hypertrophie avec des charges lourdes.', icon: 'fitness_center', img: 'https://picsum.photos/400/300?bodybuilding' },
  { id: 'lose', title: 'Perte de poids', desc: 'Brûlez les graisses et affinez-vous avec des intervalles haute intensité.', icon: 'local_fire_department', img: 'https://picsum.photos/400/300?cardio' },
  { id: 'endurance', title: 'Endurance', desc: 'Améliorez votre endurance et votre santé cardiaque sur de longues distances.', icon: 'directions_run', img: 'https://picsum.photos/400/300?running' },
  { id: 'mobility', title: 'Mobilité & Santé', desc: 'Sentez-vous mieux, bougez librement et réduisez les risques de blessures.', icon: 'self_improvement', img: 'https://picsum.photos/400/300?yoga' },
];

const SelectGoal: React.FC<Props> = ({ profile, setProfile }) => {
  const handleSelect = (goal: string) => {
    setProfile(prev => ({ ...prev, goal }));
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-dark">
      <header className="flex items-center justify-between border-b border-surface-highlight px-10 py-4 bg-background-dark z-10">
        <Link to="/" className="flex items-center gap-4 text-white">
          <span className="material-symbols-outlined text-primary text-3xl">fitness_center</span>
          <h2 className="text-xl font-bold tracking-tight">Headley</h2>
        </Link>
      </header>
      <main className="flex-1 flex flex-col items-center justify-start py-10 px-4 sm:px-10">
        <div className="w-full max-w-[960px] flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <div className="flex gap-6 justify-between items-end">
              <p className="text-white text-base font-medium">Étape 2 sur 4</p>
              <p className="text-text-secondary text-sm">Sélection de l'objectif</p>
            </div>
            <div className="rounded-full bg-surface-dark h-2 overflow-hidden">
              <div className="h-full rounded-full bg-primary" style={{width: "50%"}}></div>
            </div>
          </div>
          <div className="flex flex-col gap-2 mt-4">
            <h1 className="text-white text-4xl md:text-5xl font-black tracking-tight">Définissons votre cible.</h1>
            <p className="text-text-secondary text-lg max-w-2xl">Choisissez l'objectif qui décrit le mieux ce que vous voulez accomplir avec Headley.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
            {goals.map(g => (
              <button 
                key={g.id}
                onClick={() => handleSelect(g.title)}
                className={`group flex flex-col gap-4 p-5 rounded-xl bg-surface-dark border text-left relative transition-all duration-300 ${profile.goal === g.title ? 'border-primary ring-1 ring-primary' : 'border-surface-highlight hover:border-primary/50'}`}
              >
                <div className="w-full aspect-[4/3] rounded-lg overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                  <img alt={g.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src={g.img} />
                  <div className="absolute bottom-3 left-3 z-20 text-white">
                    <span className="material-symbols-outlined">{g.icon}</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-white text-lg font-bold mb-1">{g.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{g.desc}</p>
                </div>
                {profile.goal === g.title && (
                  <div className="absolute top-4 right-4 text-primary">
                    <span className="material-symbols-outlined fill-current">check_circle</span>
                  </div>
                )}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between pt-8 pb-10 border-t border-surface-highlight mt-4">
            <Link to="/intro" className="flex items-center justify-center h-12 px-6 rounded-lg text-white hover:bg-surface-dark transition-colors font-bold">
              Retour
            </Link>
            <Link to="/onboarding/level" className="flex min-w-[120px] items-center justify-center rounded-lg h-12 px-8 bg-primary hover:bg-green-400 text-background-dark font-bold shadow-[0_0_20px_rgba(19,236,91,0.3)]">
              Continuer
              <span className="material-symbols-outlined ml-2 text-sm">arrow_forward</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SelectGoal;
