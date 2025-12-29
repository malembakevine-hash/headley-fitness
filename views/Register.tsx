
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-dark text-white min-h-screen">
      <div className="flex h-screen w-full flex-col lg:flex-row">
        <div className="relative hidden lg:flex w-1/2 flex-col justify-between p-12 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-background-dark/70 mix-blend-multiply z-10"></div>
            <div className="h-full w-full bg-cover bg-center" style={{backgroundImage: 'url("https://picsum.photos/1200/1000?fitness-portrait")'}}></div>
          </div>
          <div className="relative z-20 flex items-center gap-3 text-white">
            <span className="material-symbols-outlined text-primary text-3xl">fitness_center</span>
            <h2 className="text-2xl font-bold tracking-tight">Headley</h2>
          </div>
          <div className="relative z-20 max-w-lg">
            <p className="text-white text-5xl font-black leading-tight mb-4">Rejoignez Headley</p>
            <p className="text-text-secondary text-lg mb-8">Votre voyage adaptatif commence maintenant. Créez un compte pour sauvegarder votre plan personnalisé et débloquer votre plein potentiel.</p>
            <div className="space-y-4">
              {['Ajustements de séance pilotés par l\'IA', 'Suivi des habitudes en temps réel', 'Analyse de progrès basée sur les données'].map(f => (
                <div key={f} className="flex items-center gap-x-4">
                  <div className="flex items-center justify-center size-6 rounded-full bg-primary/20 text-primary">
                    <span className="material-symbols-outlined text-[18px]">check</span>
                  </div>
                  <p className="text-white text-base font-normal">{f}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative z-20"><p className="text-gray-500 text-xs">© 2024 Headley Fitness.</p></div>
        </div>
        <div className="relative flex w-full lg:w-1/2 flex-col justify-center items-center p-6 sm:p-12 overflow-y-auto">
          <div className="w-full max-w-md space-y-8">
            <div className="text-center lg:text-left">
              <h1 className="text-3xl font-bold text-white tracking-tight">Créez votre compte</h1>
              <p className="mt-2 text-sm text-text-secondary">Commencez votre essai gratuit de 30 jours.</p>
            </div>
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); navigate('/dashboard'); }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-white">Adresse e-mail</label>
                  <div className="relative mt-2">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-text-secondary material-symbols-outlined">mail</span>
                    <input className="block w-full rounded-md border-0 py-3 pl-10 bg-surface-dark text-white ring-1 ring-surface-highlight focus:ring-2 focus:ring-primary" placeholder="vous@exemple.com" type="email" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white">Mot de passe</label>
                  <div className="relative mt-2">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-text-secondary material-symbols-outlined">lock</span>
                    <input className="block w-full rounded-md border-0 py-3 pl-10 bg-surface-dark text-white ring-1 ring-surface-highlight focus:ring-2 focus:ring-primary" placeholder="••••••••" type="password"/>
                  </div>
                </div>
              </div>
              <button type="submit" className="flex w-full items-center justify-center rounded-lg h-12 bg-primary hover:bg-[#10d650] text-background-dark font-bold shadow-[0_0_20px_rgba(19,236,91,0.3)] transition-all">
                Créer mon compte
              </button>
            </form>
            <p className="text-center text-sm text-text-secondary">
              Déjà un compte ? <Link to="/login" className="font-semibold text-primary">Connexion</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
