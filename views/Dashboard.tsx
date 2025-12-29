
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { UserProfile } from '../types';
import AIChat from '../components/AIChat';
import { ImageAnalyzer, VideoAnalyzer } from '../components/Analyzers';
import LiveCoach from '../components/LiveCoach';
import { geminiService } from '../geminiService';

interface Props {
  profile: UserProfile;
}

const DashboardPage: React.FC<Props> = ({ profile }) => {
  const [showLive, setShowLive] = useState(false);
  const [motivationImg, setMotivationImg] = useState<string | null>(null);
  const [isGeneratingMotivation, setIsGeneratingMotivation] = useState(false);
  const [waterCount, setWaterCount] = useState(3);
  const location = useLocation();

  const generateMotivation = async () => {
    setIsGeneratingMotivation(true);
    setMotivationImg(null); // Clear previous
    try {
      const img = await geminiService.generateMotivation(`Un athlète déterminant s'entraînant avec acharnement pour atteindre son objectif de ${profile.goal}. Style cinématique, néon vert.`);
      setMotivationImg(img);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingMotivation(false);
    }
  };

  const navLinks = [
    { to: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
    { to: '/plan', icon: 'calendar_today', label: 'Plan' },
    { to: '/exercises', icon: 'fitness_center', label: 'Exercices' },
    { to: '/profile', icon: 'person', label: 'Profil' }
  ];

  return (
    <div className="flex h-screen w-full bg-background-dark overflow-hidden flex-col md:flex-row font-body">
      {showLive && <LiveCoach onClose={() => setShowLive(false)} />}
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-72 h-full border-r border-white/5 bg-[#08100a]">
        <div className="p-10 flex items-center gap-4">
          <div className="h-12 w-12 rounded-[1.2rem] bg-gradient-to-tr from-primary to-emerald-600 flex items-center justify-center text-black font-black text-2xl italic shadow-lg shadow-primary/20 font-display">H</div>
          <h1 className="text-2xl font-black text-white italic tracking-tighter uppercase font-display">Headley</h1>
        </div>
        <nav className="flex flex-col gap-4 px-8 mt-12">
          {navLinks.map(link => (
            <Link 
              key={link.to} 
              to={link.to} 
              className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 ${location.pathname === link.to ? 'bg-primary text-background-dark shadow-2xl shadow-primary/20' : 'text-text-secondary hover:text-white hover:bg-white/5'}`}
            >
              <span className={`material-symbols-outlined text-2xl ${location.pathname === link.to ? 'font-black' : ''}`}>{link.icon}</span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] font-display">{link.label}</span>
            </Link>
          ))}
          <button onClick={() => setShowLive(true)} className="flex items-center justify-center gap-4 px-6 py-5 rounded-2xl text-primary border-2 border-primary/30 mt-14 hover:bg-primary/10 transition-all group font-display shadow-lg shadow-primary/5">
            <span className="material-symbols-outlined animate-pulse text-2xl">videocam</span>
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Coaching Live</span>
          </button>
        </nav>
      </aside>

      <main className="flex-1 h-full overflow-y-auto pb-32 md:pb-0 bg-gradient-to-b from-surface-dark/10 to-background-dark">
        <div className="max-w-[1500px] mx-auto p-8 md:p-16 flex flex-col gap-12">
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-3">
              <h2 className="text-5xl md:text-8xl font-black text-white italic tracking-tighter uppercase font-display leading-none">Salut, {profile.name.split(' ')[0]} 👋🔥</h2>
              <p className="text-text-secondary text-xl font-medium tracking-wide font-display">OBJECTIF : <span className="text-primary font-black uppercase italic">{profile.goal}</span></p>
            </div>
            <button 
              onClick={generateMotivation} 
              disabled={isGeneratingMotivation} 
              className="group relative flex items-center justify-center gap-4 px-10 py-5 rounded-2xl bg-surface-highlight text-white border-2 border-primary/20 transition-all hover:border-primary shadow-2xl overflow-hidden font-display"
            >
              <div className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              <span className={`material-symbols-outlined text-[28px] ${isGeneratingMotivation ? 'animate-spin' : 'text-primary'}`}>{isGeneratingMotivation ? 'sync' : 'auto_awesome'}</span>
              <span className="text-[11px] font-black uppercase tracking-[0.2em] relative z-10">{isGeneratingMotivation ? 'Génération...' : 'Motivation IA'}</span>
            </button>
          </header>

          {/* Motivation Display */}
          {motivationImg && (
            <div className="animate-fade-in-up bg-surface-dark border-4 border-primary/20 rounded-[4rem] p-6 relative group shadow-2xl overflow-hidden">
               <div className="absolute top-10 right-10 z-10">
                 <button onClick={() => setMotivationImg(null)} className="size-14 rounded-full bg-black/60 backdrop-blur-2xl flex items-center justify-center text-white border border-white/20 hover:scale-110 transition-all shadow-2xl">
                    <span className="material-symbols-outlined text-3xl">close</span>
                 </button>
               </div>
               <img src={motivationImg} className="w-full h-[500px] object-cover rounded-[3rem] shadow-2xl grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700" alt="Motivation" />
               <div className="absolute bottom-12 left-12 right-12 p-12 bg-black/60 backdrop-blur-3xl rounded-[3rem] border border-white/10">
                  <p className="text-primary font-black text-xs uppercase tracking-[0.4em] mb-4 font-display">VISUEL ÉDITÉ PAR IA</p>
                  <p className="text-white text-3xl md:text-5xl font-black uppercase italic font-display leading-[1.1] tracking-tight">"Le seul mauvais entraînement est celui que vous ne faites pas."</p>
               </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Workout Hero Card */}
            <div className="col-span-1 lg:col-span-8 group relative overflow-hidden rounded-[4rem] bg-surface-dark border border-white/5 hover:border-primary/40 transition-all duration-700 shadow-2xl min-h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-10"></div>
              <div className="absolute inset-0 bg-cover bg-center opacity-60 group-hover:scale-110 transition-transform duration-[3s]" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=1200")'}}></div>
              <div className="relative z-20 p-12 md:p-16 flex flex-col h-full justify-between">
                <div>
                  <span className="px-6 py-2.5 rounded-full bg-primary text-background-dark text-[11px] font-black uppercase tracking-[0.3em] shadow-xl shadow-primary/20 font-display">PROCHAINE SÉANCE</span>
                </div>
                <div className="flex flex-col gap-8 mt-auto">
                  <h3 className="text-5xl md:text-8xl font-black text-white leading-[0.9] uppercase italic tracking-tighter font-display">
                    {profile.customRoutine.length > 0 ? "MA ROUTINE IA" : "PUISSANCE BRUTE"}
                  </h3>
                  <div className="flex flex-wrap items-center gap-12 font-display">
                    <div className="flex items-center gap-4"><span className="material-symbols-outlined text-primary text-4xl">timer</span><span className="text-xl font-black text-white uppercase italic tracking-tight">45m</span></div>
                    <div className="flex items-center gap-4"><span className="material-symbols-outlined text-orange-500 text-4xl">local_fire_department</span><span className="text-xl font-black text-white uppercase italic tracking-tight">~420 kcal</span></div>
                    <div className="flex items-center gap-4"><span className="material-symbols-outlined text-blue-400 text-4xl">format_list_bulleted</span><span className="text-xl font-black text-white uppercase italic tracking-tight">{profile.customRoutine.length || 6} Ex.</span></div>
                  </div>
                  <Link to="/exercises" className="w-full sm:w-fit px-20 py-8 rounded-[2.5rem] bg-primary hover:bg-primary-hover text-background-dark font-black text-2xl uppercase italic shadow-2xl shadow-primary/40 transition-all hover:scale-105 active:scale-95 text-center font-display">
                    C'EST PARTI !
                  </Link>
                </div>
              </div>
            </div>

            {/* Health Stats */}
            <div className="col-span-1 lg:col-span-4 flex flex-col gap-10">
              <div className="bg-surface-dark border border-white/5 rounded-[3.5rem] p-10 flex flex-col gap-8 shadow-xl hover:border-blue-500/30 transition-all duration-500">
                <div className="flex items-center justify-between font-display">
                  <div className="flex items-center gap-4">
                    <span className="material-symbols-outlined text-blue-400 text-4xl">water_drop</span>
                    <span className="font-black text-white uppercase text-sm tracking-widest italic">Hydratation</span>
                  </div>
                  <span className="text-xs font-black text-blue-400 bg-blue-500/10 px-4 py-1.5 rounded-full uppercase italic">{waterCount * 0.25}L / 2L</span>
                </div>
                <div className="grid grid-cols-4 gap-4">
                  {[1,2,3,4,5,6,7,8].map(i => (
                    <button 
                      key={i} 
                      onClick={() => setWaterCount(i)}
                      className={`h-16 rounded-2xl transition-all duration-300 border-2 flex items-center justify-center ${i <= waterCount ? 'bg-blue-500 border-blue-400 text-white shadow-xl shadow-blue-500/20' : 'bg-background-dark border-white/5 text-gray-700 hover:border-blue-400/50'}`}
                    >
                      <span className="material-symbols-outlined text-2xl">local_drink</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-surface-dark border border-white/5 rounded-[3.5rem] p-10 shadow-xl hover:border-orange-500/30 transition-all duration-500 flex flex-col gap-8">
                <div className="flex items-center justify-between font-display">
                  <span className="font-black text-white uppercase text-sm tracking-widest italic flex items-center gap-4"><span className="material-symbols-outlined text-orange-500 text-4xl">nutrition</span>Calories</span>
                  <span className="text-[11px] text-gray-600 font-black uppercase tracking-widest">Aujourd'hui</span>
                </div>
                <div className="space-y-10">
                  <div className="space-y-4">
                    <div className="flex justify-between text-[11px] font-black uppercase text-gray-500 tracking-widest font-display"><span>Protéines</span><span className="text-primary">120g / 150g</span></div>
                    <div className="w-full h-3 bg-background-dark rounded-full overflow-hidden border border-white/5"><div className="bg-primary h-full rounded-full" style={{width: '80%'}}></div></div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between text-[11px] font-black uppercase text-gray-500 tracking-widest font-display"><span>Énergie</span><span className="text-orange-500">1.800 kcal</span></div>
                    <div className="w-full h-3 bg-background-dark rounded-full overflow-hidden border border-white/5"><div className="bg-orange-500 h-full rounded-full" style={{width: '60%'}}></div></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-span-1 lg:col-span-6"><ImageAnalyzer /></div>
            <div className="col-span-1 lg:col-span-6"><VideoAnalyzer /></div>

            {/* Quick Stats Grid */}
            <div className="col-span-1 lg:col-span-12 grid grid-cols-2 md:grid-cols-4 gap-8 font-display">
              {[
                { label: 'Ma Routine', value: `${profile.customRoutine.length}`, sub: 'Exercices', icon: 'list_alt', color: 'text-primary' },
                { label: 'Calendrier', value: `${profile.workoutDays.length}`, sub: 'Séances/Mo', icon: 'event', color: 'text-blue-400' },
                { label: 'Séquence', value: `${profile.workoutDays.length > 5 ? '12' : '0'}`, sub: 'Jours Actifs', icon: 'local_fire_department', color: 'text-orange-500' },
                { label: 'Vitals IA', value: '92%', sub: 'Niveau Santé', icon: 'favorite', color: 'text-emerald-400' }
              ].map((stat, i) => (
                <div key={i} className="bg-surface-dark border border-white/5 rounded-[3rem] p-10 flex flex-col gap-3 hover:scale-[1.03] transition-all duration-500 hover:border-white/20 shadow-2xl">
                  <span className={`material-symbols-outlined ${stat.color} text-5xl mb-6`}>{stat.icon}</span>
                  <p className="text-[11px] text-text-secondary uppercase font-black tracking-widest">{stat.label}</p>
                  <div className="text-4xl md:text-6xl font-black text-white italic tracking-tighter leading-none">{stat.value}</div>
                  <p className="text-[11px] text-gray-700 font-bold uppercase mt-4 tracking-widest">{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#08100a]/95 backdrop-blur-3xl border-t border-white/5 flex justify-between items-center px-12 py-6 z-[60] pb-safe font-display">
        {navLinks.map(link => (
          <Link key={link.to} to={link.to} className={`flex flex-col items-center gap-2 transition-all duration-300 ${location.pathname === link.to ? 'text-primary scale-110' : 'text-gray-600'}`}>
            <span className={`material-symbols-outlined text-3xl ${location.pathname === link.to ? 'font-black' : ''}`}>{link.icon}</span>
            <span className="text-[9px] font-black uppercase tracking-widest">{link.label}</span>
          </Link>
        ))}
      </nav>

      <AIChat />
    </div>
  );
};

export default DashboardPage;
