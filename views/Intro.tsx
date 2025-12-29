
import React from 'react';
import { Link } from 'react-router-dom';

const IntroPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-background-dark">
      <header className="w-full border-b border-surface-highlight bg-background-dark/80 backdrop-blur-md sticky top-0 z-50">
        <div className="px-4 md:px-10 py-3 flex items-center justify-between max-w-[1280px] mx-auto w-full">
          <Link to="/" className="flex items-center gap-4 text-white hover:opacity-80 transition-opacity">
            <span className="material-symbols-outlined text-primary text-3xl">fitness_center</span>
            <h2 className="text-white text-xl font-bold leading-tight">Headley</h2>
          </Link>
          <Link to="/login" className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-lg h-9 px-4 border border-surface-highlight bg-transparent text-white hover:bg-surface-dark transition-colors text-sm font-bold">
            Connexion
          </Link>
        </div>
      </header>
      <main className="flex-1 flex flex-col items-center">
        <div className="w-full max-w-[960px] px-4 md:px-10 py-6">
          <div className="flex flex-col gap-3">
            <div className="flex gap-6 justify-between items-center">
              <p className="text-white/80 text-sm font-medium uppercase tracking-wider">Étape 1 sur 5 : Introduction</p>
              <span className="text-primary text-xs font-bold">20%</span>
            </div>
            <div className="rounded-full bg-surface-dark h-1.5 w-full overflow-hidden">
              <div className="h-full rounded-full bg-primary shadow-[0_0_10px_rgba(19,236,91,0.5)] transition-all duration-500 w-[20%]"></div>
            </div>
          </div>
        </div>
        <div className="w-full max-w-[1120px] px-4 md:px-10 flex-1 flex flex-col justify-center">
          <div className="py-8 md:py-12">
            <div className="flex flex-col-reverse md:flex-row items-center gap-10 md:gap-16">
              <div className="flex flex-col gap-8 flex-1 w-full text-center md:text-left">
                <div className="flex flex-col gap-4">
                  <h1 className="text-white text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-[-0.03em]">
                    Intelligence Fitness,<br/> <span className="text-primary">Évoluée.</span>
                  </h1>
                  <h2 className="text-gray-300 text-lg md:text-xl font-normal leading-relaxed max-w-[600px] mx-auto md:mx-0 font-body">
                    Arrêtez de deviner. Headley construit un plan d'entraînement personnalisé qui s'adapte à votre récupération, vos habitudes et vos progrès en temps réel.
                  </h2>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <Link to="/onboarding/goal" className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-primary hover:bg-[#0fd650] text-background-dark text-base font-bold transition-all shadow-[0_0_20px_rgba(19,236,91,0.3)]">
                    Créer mon plan
                  </Link>
                  <button className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-surface-dark border border-surface-highlight text-white hover:bg-[#25382b] transition-colors text-base font-medium">
                    En savoir plus
                  </button>
                </div>
              </div>
              <div className="flex-1 w-full max-w-[500px] md:max-w-none relative group">
                <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full opacity-50 group-hover:opacity-70 transition-opacity duration-1000"></div>
                <div className="relative w-full aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden border border-surface-highlight bg-surface-dark shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-t from-background-dark to-transparent z-10 opacity-60"></div>
                  <div className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{backgroundImage: "url('https://picsum.photos/800/600?gym')"}}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default IntroPage;
