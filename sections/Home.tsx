
import React from 'react';
import { Section } from '../types';

interface HomeProps {
  onNavigate: (section: Section) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Promo Bar */}
      <div className="bg-[#f97316] py-3 px-6 text-center">
        <p className="text-white text-[10px] font-black uppercase tracking-[0.2em] leading-tight">
          Matrícula gratuita este mes · Marín
        </p>
      </div>

      <div className="px-8 py-12 space-y-12">
        {/* Hero Section */}
        <section className="text-center space-y-6">
          <h2 className="text-[#f97316] font-bold tracking-[0.4em] text-[11px] uppercase">
            Tu centro de transformación en Marín
          </h2>
          <h1 className="text-[54px] font-black text-slate-900 leading-[0.9] tracking-tighter uppercase font-title">
            No es solo gym.<br />
            <span className="text-gradient italic">Es tu cambio.</span>
          </h1>
          <p className="text-slate-500 text-sm leading-relaxed max-w-[90%] mx-auto pt-2 font-medium">
            Instalaciones de primer nivel abiertas las 24 horas. Entrena con la mejor maquinaria en el corazón de Marín.
          </p>
        </section>

        {/* CTAs */}
        <section className="flex flex-col gap-4">
          <button 
            onClick={() => onNavigate('pricing')}
            className="w-full py-5 bg-blue-700 text-white font-black rounded-2xl text-xs uppercase tracking-[0.2em] shadow-xl shadow-blue-600/20 active:scale-95 transition-all"
          >
            Quiero Empezar
          </button>
          <button 
            onClick={() => onNavigate('location')}
            className="w-full py-5 bg-slate-100 text-slate-900 font-black rounded-2xl text-xs uppercase tracking-[0.2em] active:scale-95 transition-all"
          >
            Dónde estamos
          </button>
        </section>

        {/* Feature Cards de tu versión Pro */}
        <section className="grid grid-cols-1 gap-6 pt-4">
           <div className="p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-soft text-center group">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-blue-600 text-xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <i className="fas fa-heart-pulse"></i>
              </div>
              <h3 className="font-black text-lg uppercase italic mb-2 font-title">Asesoramiento Real</h3>
              <p className="text-slate-500 text-[11px] font-medium leading-relaxed">Te enseñamos la técnica correcta para que cada repetición cuente.</p>
           </div>
           
           <div className="p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-soft text-center group">
              <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-orange-600 text-xl group-hover:bg-orange-600 group-hover:text-white transition-all">
                  <i className="fas fa-dumbbell"></i>
              </div>
              <h3 className="font-black text-lg uppercase italic mb-2 font-title">Material de Élite</h3>
              <p className="text-slate-500 text-[11px] font-medium leading-relaxed">Hammer Strength y Life Fitness de última generación.</p>
           </div>
        </section>

        {/* Nutrition Banner (Estilo Pro sin imagen problemática) */}
        <section className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            <div className="space-y-2">
              <p className="text-orange-500 text-[10px] font-black uppercase tracking-[0.3em] italic">
                El combustible del cambio
              </p>
              <h3 className="text-4xl font-black uppercase italic tracking-tighter leading-none">
                NUTRICIÓN<br />
                <span className="text-blue-500 underline decoration-white underline-offset-8">INTELIGENTE</span>
              </h3>
            </div>
            <p className="text-slate-400 text-xs font-medium leading-relaxed">
              No solo entrenamos tu cuerpo, optimizamos tu alimentación con planes personalizados.
            </p>
            <button 
              onClick={() => onNavigate('contact')}
              className="w-full py-4 border-2 border-white/20 text-white font-black rounded-2xl text-[10px] uppercase tracking-widest hover:bg-white hover:text-slate-900 transition-all"
            >
              MÁS INFORMACIÓN
            </button>
          </div>
          {/* Decoración geométrica */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full -translate-y-16 translate-x-16 blur-3xl"></div>
        </section>
      </div>
    </div>
  );
};

export default Home;
