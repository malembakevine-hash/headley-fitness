
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const heroImages = [
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1600",
  "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&q=80&w=1600",
  "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1600"
];

const testimonials = [
  { name: "Jean-Pierre Bakole", location: "Kinshasa (RDC)", text: "Headley a changé ma façon de m'entraîner. L'IA corrige ma forme en temps réel.", img: "https://i.pravatar.cc/150?u=jp" },
  { name: "Arnaud Mabiala", location: "Brazzaville (Congo)", text: "Le plan fitness est adapté à mon rythme. Je m'entraîne au bord du fleuve Congo.", img: "https://i.pravatar.cc/150?u=arnaud" },
  { name: "Gracia Mutombo", location: "Lubumbashi (RDC)", text: "Perdre 5kg n'a jamais été aussi simple avec le suivi nutritionnel intelligent.", img: "https://i.pravatar.cc/150?u=gracia" }
];

const partners = ["NIKE", "ADIDAS", "PUMA", "GNC", "UNDER ARMOUR", "APPLE HEALTH", "GARMIN", "FITBIT", "STRAVA", "ORANGE", "AIRTEL", "MTN"];

const LandingPage: React.FC = () => {
  const [currentHero, setCurrentHero] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-dark overflow-x-hidden font-body">
      <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background-dark/95 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-4xl">fitness_center</span>
            <h2 className="text-2xl font-black tracking-tighter uppercase italic font-display">Headley</h2>
          </div>
          <nav className="hidden md:flex items-center gap-10 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 font-display">
            <a className="hover:text-primary transition-colors" href="#features">Technologie</a>
            <a className="hover:text-primary transition-colors" href="#pricing">Tarifs</a>
            <a className="hover:text-primary transition-colors" href="#testimonials">Communauté</a>
          </nav>
          <div className="flex items-center gap-6">
            <Link to="/login" className="text-xs font-black uppercase tracking-widest hover:text-primary transition-colors font-display">Connexion</Link>
            <Link to="/intro" className="flex items-center justify-center rounded-full bg-primary px-8 py-3 text-[10px] font-black text-background-dark hover:bg-primary-hover transition-all hover:scale-105 uppercase tracking-[0.2em] shadow-lg shadow-primary/20 font-display">
              Commencer
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-grow flex flex-col">
        {/* Professional Hero Section */}
        <section className="relative min-h-[95vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-background-dark/70 to-transparent z-10"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent z-10"></div>
            {heroImages.map((img, idx) => (
              <img 
                key={idx}
                src={img} 
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[2000ms] ${currentHero === idx ? 'opacity-40' : 'opacity-0'}`}
                alt="Hero"
              />
            ))}
          </div>

          <div className="container mx-auto px-6 lg:px-20 relative z-20">
            <div className="max-w-5xl animate-fade-in-up">
              <div className="inline-flex items-center gap-4 rounded-full border border-primary/20 bg-primary/5 px-6 py-2.5 text-[11px] font-black text-primary w-fit mb-12 tracking-[0.3em] uppercase backdrop-blur-md font-display">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Le futur du sport • Congo 242/243
              </div>
              <h1 className="text-6xl sm:text-8xl lg:text-[10rem] font-black tracking-tighter leading-[0.85] mb-12 uppercase italic font-display">
                DOMINEZ <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-400">VOTRE CORPS.</span>
              </h1>
              <p className="text-xl sm:text-3xl text-gray-300 max-w-3xl leading-[1.4] mb-16 font-medium">
                La première plateforme de fitness IA d'Afrique Centrale. Analyse biomécanique en temps réel et nutrition locale pour des résultats sans compromis.
              </p>
              <div className="flex flex-col sm:flex-row gap-8">
                <Link to="/intro" className="group w-full sm:w-auto flex items-center justify-center gap-6 rounded-2xl bg-primary px-16 py-8 text-2xl font-black text-background-dark hover:bg-primary-hover transition-all shadow-[0_0_60px_rgba(19,236,91,0.4)] hover:-translate-y-2 active:scale-95 uppercase italic font-display">
                  PASSER À L'ACTION
                  <span className="material-symbols-outlined font-black text-3xl group-hover:translate-x-2 transition-transform">bolt</span>
                </Link>
                <div className="flex items-center gap-4">
                   <div className="flex -space-x-3">
                      {[1,2,3,4].map(i => (
                        <img key={i} className="size-14 rounded-full border-4 border-background-dark shadow-xl" src={`https://i.pravatar.cc/150?u=${i*32}`} alt="User" />
                      ))}
                   </div>
                   <p className="text-xs font-black uppercase tracking-[0.2em] text-primary font-display">+2,500 MEMBRES</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section - Improved Spacing */}
        <section id="features" className="py-60 bg-background-dark">
          <div className="container mx-auto px-6 lg:px-20">
            <div className="grid lg:grid-cols-2 gap-40 items-center">
              <div className="space-y-24">
                <div className="inline-block px-6 py-2.5 rounded-full bg-surface-highlight text-primary text-[10px] font-black tracking-[0.3em] uppercase font-display border border-primary/10">Technologie Élite</div>
                
                <div className="space-y-8">
                   <h2 className="text-5xl md:text-8xl font-black leading-[0.9] text-white uppercase italic tracking-tighter font-display">PRÉCISION <br/> <span className="text-primary">BIOMÉCANIQUE.</span></h2>
                   <p className="text-gray-400 text-xl leading-[1.6] max-w-xl font-medium">Headley utilise la vision par ordinateur pour analyser chaque angle de votre mouvement et corriger votre posture instantanément.</p>
                </div>

                <div className="grid gap-16">
                  <div className="flex gap-10 items-start group">
                    <div className="size-20 rounded-[1.8rem] bg-surface-highlight flex items-center justify-center shrink-0 border border-white/5 group-hover:border-primary group-hover:bg-primary/5 transition-all duration-500">
                      <span className="material-symbols-outlined text-primary text-4xl">biometrics</span>
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-2xl font-black text-white uppercase italic font-display tracking-tight">Posturologie IA</h4>
                      <p className="text-gray-400 leading-relaxed text-lg max-w-md">Correction en temps réel à 2mm près. Fini les blessures, place à l'exécution parfaite.</p>
                    </div>
                  </div>
                  <div className="flex gap-10 items-start group">
                    <div className="size-20 rounded-[1.8rem] bg-surface-highlight flex items-center justify-center shrink-0 border border-white/5 group-hover:border-primary group-hover:bg-primary/5 transition-all duration-500">
                      <span className="material-symbols-outlined text-primary text-4xl">nutrition</span>
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-2xl font-black text-white uppercase italic font-display tracking-tight">Macro-Nutrition Locale</h4>
                      <p className="text-gray-400 leading-relaxed text-lg max-w-md">Des plans alimentaires basés sur les produits de nos marchés locaux (RDC & Congo).</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative group">
                <div className="absolute inset-0 bg-primary/20 blur-[180px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
                <div className="relative aspect-square rounded-[5rem] bg-surface-dark border border-white/5 overflow-hidden shadow-2xl">
                   <img src="https://images.unsplash.com/photo-1594882645126-14020914d58d?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000" alt="Connect" />
                   <div className="absolute bottom-12 left-12 right-12 p-8 bg-black/60 backdrop-blur-3xl rounded-[2.5rem] border border-white/10 flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="text-primary font-black text-[10px] uppercase tracking-widest font-display">CALIBRATION LIVE</p>
                        <p className="text-white text-lg font-bold">Angle du dos : 15.4° (Optimal)</p>
                      </div>
                      <span className="material-symbols-outlined text-primary text-4xl animate-pulse">check_circle</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-48 bg-background-dark border-y border-white/5">
           <div className="container mx-auto px-6 lg:px-20">
              <div className="text-center mb-28">
                 <h2 className="text-6xl md:text-9xl font-black tracking-tighter uppercase italic font-display mb-8">PRIX <span className="text-primary">ÉLITE.</span></h2>
                 <p className="text-gray-500 font-bold uppercase tracking-[0.4em] text-sm font-display">Dominez selon vos moyens.</p>
              </div>

              <div className="grid md:grid-cols-3 gap-12 max-w-7xl mx-auto">
                 {/* Gratuit */}
                 <div className="bg-surface-dark border border-white/5 p-14 rounded-[4rem] flex flex-col hover:border-white/20 transition-all">
                    <div className="text-gray-500 font-black text-[10px] uppercase tracking-widest mb-10 font-display">Plan Découverte</div>
                    <div className="text-7xl font-black text-white mb-12 italic font-display tracking-tighter">0$<span className="text-sm text-gray-600 font-bold italic">/mo</span></div>
                    <ul className="space-y-8 text-gray-400 mb-14 flex-grow font-medium">
                       <li className="flex items-center gap-4"><span className="material-symbols-outlined text-primary">check</span> 3 Séances / Semaine</li>
                       <li className="flex items-center gap-4"><span className="material-symbols-outlined text-primary">check</span> Bibliothèque d'exercices</li>
                       <li className="flex items-center gap-4"><span className="material-symbols-outlined text-primary">check</span> Suivi de base</li>
                    </ul>
                    <Link to="/intro" className="w-full py-6 rounded-2xl bg-white/5 text-white font-black text-xs uppercase tracking-widest text-center hover:bg-white/10 transition-all font-display border border-white/10">Essayer Gratuitement</Link>
                 </div>

                 {/* Standard */}
                 <div className="bg-gradient-to-br from-surface-highlight to-background-dark border-2 border-primary p-14 rounded-[4.5rem] flex flex-col transform scale-105 shadow-[0_0_80px_rgba(19,236,91,0.15)] relative group">
                    <div className="absolute top-0 right-10 bg-primary text-background-dark font-black text-[9px] px-8 py-3 uppercase tracking-[0.3em] font-display rounded-b-3xl">POPULAIRE</div>
                    <div className="text-primary font-black text-[10px] uppercase tracking-widest mb-10 font-display">Abonnement Standard</div>
                    <div className="text-7xl font-black text-white mb-12 italic font-display tracking-tighter">1,99$<span className="text-sm text-primary font-bold italic">/mo</span></div>
                    <ul className="space-y-8 text-white mb-14 flex-grow font-semibold">
                       <li className="flex items-center gap-4"><span className="material-symbols-outlined text-primary">check</span> Séances Illimitées</li>
                       <li className="flex items-center gap-4"><span className="material-symbols-outlined text-primary">check</span> Correction Posture IA</li>
                       <li className="flex items-center gap-4"><span className="material-symbols-outlined text-primary">check</span> Nutrition Locale RDC/CG</li>
                       <li className="flex items-center gap-4"><span className="material-symbols-outlined text-primary">check</span> Motivation IA 24/7</li>
                    </ul>
                    <Link to="/intro" className="w-full py-7 rounded-3xl bg-primary text-background-dark font-black text-sm uppercase tracking-[0.2em] text-center hover:bg-primary-hover shadow-2xl shadow-primary/30 transition-all font-display">Choisir le plan Standard</Link>
                 </div>

                 {/* Premium */}
                 <div className="bg-surface-dark border border-white/5 p-14 rounded-[4rem] flex flex-col hover:border-white/20 transition-all">
                    <div className="text-gray-500 font-black text-[10px] uppercase tracking-widest mb-10 font-display">Plan Master Elite</div>
                    <div className="text-7xl font-black text-white mb-12 italic font-display tracking-tighter">4,99$<span className="text-sm text-gray-600 font-bold italic">/mo</span></div>
                    <ul className="space-y-8 text-gray-400 mb-14 flex-grow font-medium">
                       <li className="flex items-center gap-4"><span className="material-symbols-outlined text-primary">check</span> Tout du plan Standard</li>
                       <li className="flex items-center gap-4"><span className="material-symbols-outlined text-primary">check</span> Coach Vocal IA en Direct</li>
                       <li className="flex items-center gap-4"><span className="material-symbols-outlined text-primary">check</span> Analyse Vidéo Profonde</li>
                       <li className="flex items-center gap-4"><span className="material-symbols-outlined text-primary">check</span> Support Elite VIP</li>
                    </ul>
                    <Link to="/intro" className="w-full py-6 rounded-2xl bg-white/5 text-white font-black text-xs uppercase tracking-widest text-center hover:bg-white/10 transition-all font-display border border-white/10">Passer au Premium</Link>
                 </div>
              </div>
           </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-48 bg-surface-dark/10 overflow-hidden">
          <div className="container mx-auto px-6 mb-24 text-center">
            <h2 className="text-6xl md:text-9xl font-black mb-8 tracking-tighter uppercase italic font-display">UNION <span className="text-primary">CONGO.</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg uppercase font-bold tracking-[0.4em] font-display">Propulsé par les résultats des deux rives.</p>
          </div>
          <div className="flex animate-scroll py-10">
            {[...testimonials, ...testimonials].map((t, i) => (
              <div key={i} className="mx-8 min-w-[400px] md:min-w-[600px] bg-surface-dark border border-white/5 p-16 rounded-[4.5rem] flex flex-col gap-12 hover:border-primary/50 transition-all group">
                <p className="text-white text-2xl md:text-3xl italic font-medium leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-8 mt-auto">
                  <img src={t.img} className="size-24 rounded-3xl object-cover border-4 border-primary shadow-2xl transition-transform group-hover:scale-110" alt={t.name} />
                  <div>
                    <h4 className="font-black text-white text-2xl uppercase tracking-tighter font-display">{t.name}</h4>
                    <p className="text-[11px] text-primary font-black uppercase tracking-[0.3em] font-display">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 bg-background-dark py-36">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-20">
          <div className="flex items-center gap-5">
             <span className="material-symbols-outlined text-primary text-6xl">fitness_center</span>
             <span className="text-5xl font-black tracking-tighter uppercase italic font-display">Headley</span>
          </div>
          <p className="text-gray-700 text-[11px] font-black uppercase tracking-[0.4em] font-display">© 2024 Headley Fitness IA • Congo Elite 242/243</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
