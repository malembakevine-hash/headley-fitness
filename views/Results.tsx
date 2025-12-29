
import React from 'react';
import { Link } from 'react-router-dom';
import { UserProfile, Exercise } from '../types';

interface Props {
  profile: UserProfile;
}

// Fixed Exercise definitions by adding the required 'img' property.
const exercises: Exercise[] = [
  { name: 'Échauffement dynamique', duration: '5 min', desc: 'Préparation articulaire et musculaire.', icon: 'accessibility_new', category: 'Mobilité', img: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&q=80&w=400' },
  { name: 'Squats poids du corps', sets: '3 x 12', desc: 'Focus sur la forme et la profondeur.', icon: 'fitness_center', tag: 'Bas impact', category: 'Bas', img: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&q=80&w=400' },
  { name: 'Variantes de pompes', sets: '3 x 8', desc: 'Force et stabilité du haut du corps.', icon: 'vertical_align_top', category: 'Haut', img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=400' },
  { name: 'Respiration guidée', duration: '2 min', desc: 'Retour au calme et récupération.', icon: 'spa', category: 'Mobilité', img: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400' },
];

const ResultsPage: React.FC<Props> = ({ profile }) => {
  return (
    <div className="bg-background-dark text-white min-h-screen flex flex-col">
      <nav className="w-full border-b border-surface-highlight bg-background-dark/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-green-800 flex items-center justify-center text-background-dark">
              <span className="material-symbols-outlined text-sm font-bold">bolt</span>
            </div>
            <h1 className="text-white text-xl font-bold">Headley</h1>
          </Link>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1e3325] border border-surface-highlight">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-xs font-medium text-gray-300 uppercase tracking-wider">IA En Ligne</span>
            </div>
          </div>
        </div>
      </nav>
      <main className="flex-grow flex flex-col items-center justify-center p-4 md:p-8 lg:px-40">
        <div className="max-w-[1100px] w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5 flex flex-col gap-6 lg:pt-8">
            <div className="flex flex-col gap-3">
              <h2 className="text-white text-4xl md:text-5xl font-bold leading-[1.1]">
                Votre première <span className="text-primary">session adaptative</span> est prête
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                Headley a analysé votre profil pour l'objectif : <b>{profile.goal}</b>. Voici une routine de base conçue pour poser vos fondations.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-surface-dark border border-surface-highlight">
              <div className="flex justify-between items-end mb-2">
                <span className="text-white font-medium">Intensité initiale</span>
                <span className="text-primary font-bold">Modérée</span>
              </div>
              <div className="w-full bg-background-dark rounded-full h-2.5">
                <div className="bg-primary h-2.5 rounded-full" style={{width: "65%"}}></div>
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-2 font-mono uppercase">
                <span>Récupération</span>
                <span>Performance</span>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-xl border border-surface-highlight shadow-lg group">
              <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{backgroundImage: "url('https://picsum.photos/600/400?fitness')"}}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/80 to-transparent"></div>
              <div className="relative p-6 flex flex-col gap-3">
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-primary text-xl">psychology</span>
                  <span className="text-primary text-sm font-bold uppercase tracking-wider">Conseil IA</span>
                </div>
                <p className="text-white text-xl font-bold">Calibration personnalisée</p>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Basé sur votre niveau {profile.level}, j'ai priorisé des mouvements fondamentaux pour construire de la stabilité avant d'augmenter le volume.
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col">
            <div className="bg-surface-dark border border-surface-highlight rounded-2xl p-6 md:p-8 shadow-2xl relative">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-white text-xl font-bold">Aperçu de la séance</h3>
                <div className="text-sm font-mono text-primary bg-primary/10 px-3 py-1 rounded border border-primary/20">
                  20 MIN • {exercises.length} EXERCICES
                </div>
              </div>
              <div className="space-y-6">
                {exercises.map((ex, i) => (
                  <div key={i} className="grid grid-cols-[40px_1fr] gap-x-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-surface-highlight border border-gray-600 flex items-center justify-center text-white z-10">
                        <span className="material-symbols-outlined text-[18px]">{ex.icon}</span>
                      </div>
                      {i < exercises.length - 1 && <div className="w-[2px] bg-surface-highlight h-full mt-2"></div>}
                    </div>
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-white text-lg font-bold">{ex.name}</p>
                            {ex.tag && <span className="text-[10px] font-bold bg-[#3b5443] text-primary px-1.5 py-0.5 rounded uppercase">{ex.tag}</span>}
                          </div>
                          <p className="text-gray-400 text-sm">{ex.desc}</p>
                        </div>
                        <span className="text-white font-mono text-sm">{ex.duration || ex.sets}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-surface-highlight flex flex-col sm:flex-row gap-4">
                <Link to="/register" className="flex-1 bg-primary hover:bg-[#0fd650] text-background-dark font-bold text-lg py-3 px-6 rounded-lg shadow-[0_0_20px_rgba(19,236,91,0.3)] transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined">play_arrow</span>
                  Lancer ma première séance
                </Link>
                <button className="px-4 py-3 text-sm font-medium text-gray-400 hover:text-white transition-colors">
                  Je n'ai pas cet équipement
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ResultsPage;
